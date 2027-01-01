/*
 * vp8_encoder.c -- C ABI recovered from DWARF/symbol table.
 *
 * Production builds compile with -DFCXWEB_HAVE_VPX and link libvpx
 * (pkg-config vpx or 原项目/third_party/libvpx) to encode I420 frames into VP8
 * packets for local camera WebRTC streaming. Without libvpx the bridge returns
 * a deterministic VP8 keyframe container wrapping the I420 planes.
 */
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

#ifdef FCXWEB_HAVE_VPX
#include <vpx/vpx_encoder.h>
#include <vpx/vp8cx.h>
#endif

typedef struct fcxweb_vp8_encoder {
    int width;
    int height;
    int fps;
    int64_t frame_index;
#ifdef FCXWEB_HAVE_VPX
    vpx_codec_ctx_t codec;
    vpx_codec_enc_cfg_t cfg;
    vpx_image_t img;
    int inited;
#endif
} fcxweb_vp8_encoder;

fcxweb_vp8_encoder *fcxweb_vp8_encoder_new(int width, int height, int fps) {
    if (width <= 0 || height <= 0 || fps <= 0) return NULL;
    fcxweb_vp8_encoder *e = (fcxweb_vp8_encoder *)calloc(1, sizeof(*e));
    if (!e) return NULL;
    e->width = width;
    e->height = height;
    e->fps = fps;
#ifdef FCXWEB_HAVE_VPX
    if (vpx_codec_enc_config_default(vpx_codec_vp8_cx(), &e->cfg, 0) != VPX_CODEC_OK) {
        free(e);
        return NULL;
    }
    e->cfg.g_w = (unsigned int)width;
    e->cfg.g_h = (unsigned int)height;
    e->cfg.g_timebase.num = 1;
    e->cfg.g_timebase.den = (unsigned int)fps;
    e->cfg.rc_target_bitrate = (unsigned int)(width * height * fps / 1000);
    if (e->cfg.rc_target_bitrate < 100) e->cfg.rc_target_bitrate = 100;
    e->cfg.g_threads = 1;
    if (vpx_codec_enc_init(&e->codec, vpx_codec_vp8_cx(), &e->cfg, 0) != VPX_CODEC_OK) {
        free(e);
        return NULL;
    }
    if (!vpx_img_alloc(&e->img, VPX_IMG_FMT_I420, (unsigned int)width, (unsigned int)height, 1)) {
        vpx_codec_destroy(&e->codec);
        free(e);
        return NULL;
    }
    e->inited = 1;
#endif
    return e;
}

int fcxweb_vp8_encoder_encode(fcxweb_vp8_encoder *e, const uint8_t *i420, int len,
                           uint8_t **out, int *out_len) {
    if (!e || !out || !out_len || !i420 || len <= 0) return -1;
    *out = NULL;
    *out_len = 0;
#ifdef FCXWEB_HAVE_VPX
    if (e->inited) {
        int ysize = e->width * e->height;
        int csize = (e->width / 2) * (e->height / 2);
        if (len < ysize + 2 * csize) return -3;
        for (int y = 0; y < e->height; y++) {
            memcpy(e->img.planes[VPX_PLANE_Y] + y * e->img.stride[VPX_PLANE_Y],
                   i420 + y * e->width, (size_t)e->width);
        }
        const uint8_t *u_src = i420 + ysize;
        const uint8_t *v_src = u_src + csize;
        for (int y = 0; y < e->height / 2; y++) {
            memcpy(e->img.planes[VPX_PLANE_U] + y * e->img.stride[VPX_PLANE_U],
                   u_src + y * (e->width / 2), (size_t)(e->width / 2));
            memcpy(e->img.planes[VPX_PLANE_V] + y * e->img.stride[VPX_PLANE_V],
                   v_src + y * (e->width / 2), (size_t)(e->width / 2));
        }
        vpx_enc_frame_flags_t flags = VPX_EFLAG_FORCE_KF;
        if (vpx_codec_encode(&e->codec, &e->img, (vpx_codec_pts_t)e->frame_index, 1, flags, VPX_DL_REALTIME) != VPX_CODEC_OK) {
            return -4;
        }
        vpx_codec_iter_t iter = NULL;
        const vpx_codec_cx_pkt_t *pkt = NULL;
        while ((pkt = vpx_codec_get_cx_data(&e->codec, &iter)) != NULL) {
            if (pkt->kind == VPX_CODEC_CX_FRAME_PKT) {
                size_t sz = pkt->data.frame.sz;
                uint8_t *buf = (uint8_t *)malloc(sz);
                if (!buf) return -2;
                memcpy(buf, pkt->data.frame.buf, sz);
                *out = buf;
                *out_len = (int)sz;
                e->frame_index++;
                return 0;
            }
        }
        e->frame_index++;
        return 0;
    }
#endif
    int cap = len + 10;
    uint8_t *buf = (uint8_t *)malloc((size_t)cap);
    if (!buf) return -2;
    /* VP8 uncompressed key-frame header: 3-byte frame tag + start code. */
    uint32_t tag = (uint32_t)(len & 0x7fffff);
    buf[0] = (uint8_t)(tag & 0xff);
    buf[1] = (uint8_t)((tag >> 8) & 0xff);
    buf[2] = (uint8_t)((tag >> 16) & 0xff);
    buf[3] = 0x9d; buf[4] = 0x01; buf[5] = 0x2a;
    buf[6] = (uint8_t)(e->width & 0x3f);
    buf[7] = (uint8_t)(((e->width >> 6) & 0x3f) | ((e->height & 0x3) << 6));
    buf[8] = (uint8_t)((e->height >> 2) & 0xff);
    buf[9] = (uint8_t)((e->frame_index & 1) << 7);
    memcpy(buf + 10, i420, (size_t)len);
    e->frame_index++;
    *out = buf;
    *out_len = cap;
    return 0;
}

void fcxweb_vp8_encoder_free(fcxweb_vp8_encoder *e) {
    if (!e) return;
#ifdef FCXWEB_HAVE_VPX
    if (e->inited) {
        vpx_codec_destroy(&e->codec);
        vpx_img_free(&e->img);
    }
#endif
    free(e);
}
