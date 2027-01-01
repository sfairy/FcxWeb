/*
 * plugin_bridge.c -- C ABI recovered from DWARF/symbol table of FcxWeb/FcxServer.
 *
 * Implements the plugin host boundary used by FcxWeb/protocol/plugs.
 * A plugin is a shared library exporting:
 *   plug_init, plug_step, plug_notify, plug_close (optional all but init).
 */
#include "plugin_bridge.h"

#include <dlfcn.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct fcxweb_plug_host {
    void *dl;
    char *id;
    char *desc;
    void *ctx;
    fcxweb_plug_init_fn init;
    fcxweb_plug_step_fn step;
    fcxweb_plug_notify_fn notify;
    fcxweb_plug_close_fn close;
};

static char *dupstr(const char *s) {
    if (!s) s = "";
    size_t n = strlen(s) + 1;
    char *p = (char *)malloc(n);
    if (p) memcpy(p, s, n);
    return p;
}

fcxweb_plug_host *plug_open(const char *path, const char *id, const char *config) {
    (void)config;
    if (!path) return NULL;
    void *dl = dlopen(path, RTLD_NOW | RTLD_LOCAL);
    if (!dl) return NULL;
    fcxweb_plug_host *h = (fcxweb_plug_host *)calloc(1, sizeof(*h));
    if (!h) { dlclose(dl); return NULL; }
    h->dl = dl;
    h->id = dupstr(id ? id : path);
    h->desc = dupstr("");
    h->init = (fcxweb_plug_init_fn)dlsym(dl, "plug_init");
    h->step = (fcxweb_plug_step_fn)dlsym(dl, "plug_step");
    h->notify = (fcxweb_plug_notify_fn)dlsym(dl, "plug_notify");
    h->close = (fcxweb_plug_close_fn)dlsym(dl, "plug_close");
    return h;
}

void *plug_init_host(fcxweb_plug_host *h, const uint8_t *config, int config_len) {
    if (!h) return NULL;
    if (h->init) {
        char *cfg = (char *)malloc((size_t)config_len + 1);
        if (!cfg) return NULL;
        if (config && config_len > 0) memcpy(cfg, config, (size_t)config_len);
        cfg[config_len] = '\0';
        h->ctx = (void *)(intptr_t)h->init(h->ctx, cfg);
        free(cfg);
    }
    return h->ctx;
}

const char *plug_id_host(const fcxweb_plug_host *h) {
    return h ? h->id : NULL;
}

const char *plug_describe_host(const fcxweb_plug_host *h) {
    return h ? h->desc : NULL;
}

int plug_step_host(fcxweb_plug_host *h, const uint8_t *in, int in_len,
                   uint8_t *out, int out_cap, int *out_len) {
    if (out_len) *out_len = 0;
    if (!h || !h->step) return -1;
    int n = 0;
    int rc = h->step(h->ctx, in, in_len, out, out_cap, &n);
    if (out_len) *out_len = n;
    return rc;
}

int plug_notify_host(fcxweb_plug_host *h, const char *event, const char *payload) {
    if (!h || !h->notify) return -1;
    return h->notify(h->ctx, event ? event : "", payload ? payload : "");
}

int plug_close(fcxweb_plug_host *h) {
    if (!h) return 0;
    if (h->close) h->close(h->ctx);
    if (h->dl) dlclose(h->dl);
    free(h->id);
    free(h->desc);
    free(h);
    return 1;
}
