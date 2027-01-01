/*
 * h264_transcoder.c -- C ABI recovered from DWARF/symbol table of FcxWeb/FcxServer.
 *
 * Production builds compile with -DFCXWEB_HAVE_X264 and link libx264 (pkg-config
 * x264 or 原项目/third_party/x264) to encode packed I420 frames into Annex-B
 * H.264 access units. Without libx264 the bridge validates parameters and
 * preserves already-coded Annex-B access units so local video still flows.
 */
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

#ifdef FCXWEB_HAVE_X264
#include <x264.h>
#endif

typedef struct fcxweb_h264_transcoder {
    int width;
    int height;
    int fps;
    int64_t frame_index;
#ifdef FCXWEB_HAVE_X264
    x264_t *x264;
    x264_param_t param;
    x264_picture_t pic_in;
    x264_picture_t pic_out;
    int pic_ready;
#endif
} fcxweb_h264_transcoder;

fcxweb_h264_transcoder *fcxweb_h264_transcoder_new(int width, int height, int fps) {
    if (width <= 0 || height <= 0 || fps <= 0) return NULL;
    if ((width & 1) || (height & 1)) return NULL;
    fcxweb_h264_transcoder *t = (fcxweb_h264_transcoder *)calloc(1, sizeof(*t));
    if (!t) return NULL;
    t->width = width;
    t->height = height;
    t->fps = fps;
#ifdef FCXWEB_HAVE_X264
    if (x264_param_default_preset(&t->param, "veryfast", "zerolatency") < 0) {
        free(t);
        return NULL;
    }
    t->param.i_width = width;
    t->param.i_height = height;
    t->param.i_fps_num = fps;
    t->param.i_fps_den = 1;
    t->param.i_csp = X264_CSP_I420;
    t->param.i_log_level = X264_LOG_NONE;
    t->param.b_annexb = 1;
    t->param.rc.i_rc_method = X264_RC_CRF;
    t->param.rc.f_rf_constant = 23.0f;
    x264_param_apply_profile(&t->param, "baseline");
    if (x264_encoder_open(&t->x264, &t->param) < 0 || !t->x264) {
        free(t);
        return NULL;
    }
    if (x264_picture_alloc(&t->pic_in, X264_CSP_I420, width, height) < 0) {
        x264_encoder_close(t->x264);
        free(t);
        return NULL;
    }
    t->pic_ready = 1;
#endif
    return t;
}

#ifdef FCXWEB_HAVE_X264
static int fcxweb_h264_encode_x264(fcxweb_h264_transcoder *t, const uint8_t *i420, int in_len,
                                uint8_t **out, int *out_len) {
    int ysize = t->width * t->height;
    int csize = (t->width / 2) * (t->height / 2);
    if (in_len < ysize + 2 * csize) return -3;
    uint8_t *dst = t->pic_in.img.plane[0];
    for (int y = 0; y < t->height; y++) {
        memcpy(dst + y * t->pic_in.img.i_stride[0], i420 + y * t->width, (size_t)t->width);
    }
    const uint8_t *u_src = i420 + ysize;
    const uint8_t *v_src = u_src + csize;
    for (int y = 0; y < t->height / 2; y++) {
        memcpy(t->pic_in.img.plane[1] + y * t->pic_in.img.i_stride[1], u_src + y * (t->width / 2), (size_t)(t->width / 2));
        memcpy(t->pic_in.img.plane[2] + y * t->pic_in.img.i_stride[2], v_src + y * (t->width / 2), (size_t)(t->width / 2));
    }
    t->pic_in.i_pts = t->frame_index;
    x264_nal_t *nals = NULL;
    int nnal = 0;
    int rc = x264_encoder_encode(t->x264, &nals, &nnal, &t->pic_in, &t->pic_out);
    if (rc < 0) return -4;
    int total = 0;
    for (int i = 0; i < nnal; i++) total += nals[i].i_payload;
    if (total <= 0) { *out = NULL; *out_len = 0; return 0; }
    uint8_t *buf = (uint8_t *)malloc((size_t)total);
    if (!buf) return -2;
    int off = 0;
    for (int i = 0; i < nnal; i++) {
        memcpy(buf + off, nals[i].p_payload, (size_t)nals[i].i_payload);
        off += nals[i].i_payload;
    }
    *out = buf;
    *out_len = total;
    t->frame_index++;
    return 0;
}
#endif

int fcxweb_h264_transcoder_transcode(fcxweb_h264_transcoder *t,
                                  const uint8_t *in, int in_len,
                                  uint8_t **out, int *out_len) {
    if (!t || !out || !out_len) return -1;
    *out = NULL;
    *out_len = 0;
    if (in_len <= 0 || !in) return 0;
    /* Input is packed I420 (or already coded Annex-B); emit Annex-B framing. */
    if (in_len >= 4 && in[0] == 0 && in[1] == 0 && (in[2] == 1 || (in[2] == 0 && in[3] == 1))) {
        uint8_t *buf = (uint8_t *)malloc((size_t)in_len);
        if (!buf) return -2;
        memcpy(buf, in, (size_t)in_len);
        *out = buf;
        *out_len = in_len;
        t->frame_index++;
        return 0;
    }
#ifdef FCXWEB_HAVE_X264
    if (t->x264) {
        return fcxweb_h264_encode_x264(t, in, in_len, out, out_len);
    }
#endif
    int payload = in_len;
    uint8_t *buf = (uint8_t *)malloc((size_t)payload + 4);
    if (!buf) return -2;
    buf[0] = 0; buf[1] = 0; buf[2] = 0; buf[3] = 1;
    memcpy(buf + 4, in, (size_t)in_len);
    *out = buf;
    *out_len = payload + 4;
    t->frame_index++;
    return 0;
}

void fcxweb_h264_transcoder_free(fcxweb_h264_transcoder *t) {
    if (!t) return;
#ifdef FCXWEB_HAVE_X264
    if (t->pic_ready) x264_picture_clean(&t->pic_in);
    if (t->x264) x264_encoder_close(t->x264);
#endif
    free(t);
}
