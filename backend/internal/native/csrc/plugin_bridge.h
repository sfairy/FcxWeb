#ifndef ISM_PLUGIN_BRIDGE_H
#define ISM_PLUGIN_BRIDGE_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct ism_plug_host ism_plug_host;

typedef int (*ism_plug_init_fn)(void *ctx, const char *config);
typedef int (*ism_plug_step_fn)(void *ctx, const uint8_t *in, int in_len,
                                uint8_t *out, int out_cap, int *out_len);
typedef int (*ism_plug_notify_fn)(void *ctx, const char *event, const char *payload);
typedef void (*ism_plug_close_fn)(void *ctx);

/* Open a plugin shared object and resolve the sdk entry points. */
ism_plug_host *plug_open(const char *path, const char *id, const char *config);
void *plug_init_host(ism_plug_host *host, const uint8_t *config, int config_len);
const char *plug_id_host(const ism_plug_host *host);
const char *plug_describe_host(const ism_plug_host *host);
int plug_step_host(ism_plug_host *host, const uint8_t *in, int in_len,
                   uint8_t *out, int out_cap, int *out_len);
int plug_notify_host(ism_plug_host *host, const char *event, const char *payload);
int plug_close(ism_plug_host *host);

#ifdef __cplusplus
}
#endif

#endif
