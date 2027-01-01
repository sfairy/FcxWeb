/*
 * v4l2_source.c -- Linux V4L2 capture bridge (source_linux.go / v4l2_format_64.go).
 */
#ifdef __linux__

#include <errno.h>
#include <fcntl.h>
#include <linux/videodev2.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/ioctl.h>
#include <sys/mman.h>
#include <sys/select.h>
#include <unistd.h>

typedef struct fcxweb_v4l2_source {
    int fd;
    int width;
    int height;
    int fps;
    unsigned int nbuf;
    struct {
        void *start;
        size_t length;
    } *bufs;
} fcxweb_v4l2_source;

fcxweb_v4l2_source *fcxweb_v4l2_open(const char *dev, int width, int height, int fps) {
    if (!dev) return NULL;
    int fd = open(dev, O_RDWR | O_NONBLOCK, 0);
    if (fd < 0) return NULL;
    struct v4l2_format fmt;
    memset(&fmt, 0, sizeof(fmt));
    fmt.type = V4L2_BUF_TYPE_VIDEO_CAPTURE;
    fmt.fmt.pix.width = (unsigned int)width;
    fmt.fmt.pix.height = (unsigned int)height;
    fmt.fmt.pix.pixelformat = V4L2_PIX_FMT_YUV420;
    fmt.fmt.pix.field = V4L2_FIELD_NONE;
    if (ioctl(fd, VIDIOC_S_FMT, &fmt) < 0) { close(fd); return NULL; }
    struct v4l2_streamparm parm;
    memset(&parm, 0, sizeof(parm));
    parm.type = V4L2_BUF_TYPE_VIDEO_CAPTURE;
    parm.parm.capture.timeperframe.numerator = 1;
    parm.parm.capture.timeperframe.denominator = (unsigned int)(fps > 0 ? fps : 25);
    ioctl(fd, VIDIOC_S_PARM, &parm);
    struct v4l2_requestbuffers req;
    memset(&req, 0, sizeof(req));
    req.count = 4;
    req.type = V4L2_BUF_TYPE_VIDEO_CAPTURE;
    req.memory = V4L2_MEMORY_MMAP;
    if (ioctl(fd, VIDIOC_REQBUFS, &req) < 0 || req.count < 1) { close(fd); return NULL; }
    fcxweb_v4l2_source *s = (fcxweb_v4l2_source *)calloc(1, sizeof(*s));
    if (!s) { close(fd); return NULL; }
    s->fd = fd;
    s->width = (int)fmt.fmt.pix.width;
    s->height = (int)fmt.fmt.pix.height;
    s->fps = fps;
    s->nbuf = req.count;
    s->bufs = (void *)calloc(req.count, sizeof(*s->bufs));
    for (unsigned int i = 0; i < req.count; i++) {
        struct v4l2_buffer b;
        memset(&b, 0, sizeof(b));
        b.type = V4L2_BUF_TYPE_VIDEO_CAPTURE;
        b.memory = V4L2_MEMORY_MMAP;
        b.index = i;
        if (ioctl(fd, VIDIOC_QUERYBUF, &b) < 0) { close(fd); return NULL; }
        s->bufs[i].length = b.length;
        s->bufs[i].start = mmap(NULL, b.length, PROT_READ | PROT_WRITE, MAP_SHARED, fd, b.m.offset);
        if (s->bufs[i].start == MAP_FAILED) { close(fd); return NULL; }
        ioctl(fd, VIDIOC_QBUF, &b);
    }
    int type = V4L2_BUF_TYPE_VIDEO_CAPTURE;
    ioctl(fd, VIDIOC_STREAMON, &type);
    return s;
}

int fcxweb_v4l2_read_frame(fcxweb_v4l2_source *s, uint8_t *out, int cap) {
    if (!s || !out || cap <= 0) return -1;
    fd_set fds;
    FD_ZERO(&fds);
    FD_SET(s->fd, &fds);
    struct timeval tv;
    tv.tv_sec = 1; tv.tv_usec = 0;
    int r = select(s->fd + 1, &fds, NULL, NULL, &tv);
    if (r <= 0) return 0;
    struct v4l2_buffer b;
    memset(&b, 0, sizeof(b));
    b.type = V4L2_BUF_TYPE_VIDEO_CAPTURE;
    b.memory = V4L2_MEMORY_MMAP;
    if (ioctl(s->fd, VIDIOC_DQBUF, &b) < 0) return -1;
    int n = (int)(b.bytesused < (unsigned int)cap ? b.bytesused : (unsigned int)cap);
    memcpy(out, s->bufs[b.index].start, (size_t)n);
    ioctl(s->fd, VIDIOC_QBUF, &b);
    return n;
}

void fcxweb_v4l2_close(fcxweb_v4l2_source *s) {
    if (!s) return;
    int type = V4L2_BUF_TYPE_VIDEO_CAPTURE;
    ioctl(s->fd, VIDIOC_STREAMOFF, &type);
    for (unsigned int i = 0; i < s->nbuf; i++)
        munmap(s->bufs[i].start, s->bufs[i].length);
    free(s->bufs);
    close(s->fd);
    free(s);
}

#endif
