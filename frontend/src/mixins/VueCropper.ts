// any-boundary: restored decompiled module surface
// Recovered external module 7e79 (mapped from original bundle evidence).
// VueCropper wrapper module (original webpack module 7e79) backed by cropperjs.
import Cropper from "cropperjs";
export const VueCropper: any = {
  name: "VueCropper",
  props: {
    img: {
      type: [String, Blob],
      default: ""
    },
    showInfo: {
      type: Boolean,
      default: false
    },
    autoCrop: {
      type: Boolean,
      default: true
    },
    autoCropWidth: {
      type: Number,
      default: 0
    },
    autoCropHeight: {
      type: Number,
      default: 0
    },
    fixedBox: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      cropper: null,
      scale: 1
    };
  },
  watch: {
    img(this: any, fieldValue?: any) {
      this.init(fieldValue);
    }
  },
  mounted(this: any) {
    this.init(this.img);
  },
  beforeDestroy(this: any) {
    if (this.cropper) {
      this.cropper.destroy();
      this.cropper = null;
    }
  },
  methods: {
    init(this: any, src?: any) {
      if (!src || !this.$refs.image) return;
      if (this.cropper) {
        this.cropper.replace(typeof src === "string" ? src : URL.createObjectURL(src));
        return;
      }
      const options: any = {
        viewMode: 1,
        dragMode: "move",
        autoCrop: this.autoCrop,
        fixedBox: this.fixedBox,
        background: false
      };
      if (this.autoCropWidth > 0) options.autoCropArea = 1;
      if (this.autoCropWidth > 0 && this.autoCropHeight > 0) options.aspectRatio = this.autoCropWidth / this.autoCropHeight;
      this.cropper = new Cropper(this.$refs.image, options);
      this.cropper.$cropper = this.cropper;
      this.emitPreview();
    },
    emitPreview(this: any) {
      if (this.showInfo) this.$emit("realTime", {
        w: this.autoCropWidth,
        h: this.autoCropHeight
      });
    },
    changeScale(this: any, scale?: any) {
      if (!this.cropper) return;
      const next: any = Math.max(0.1, this.scale + (scale > 0 ? 0.1 : -0.1));
      this.cropper.zoom(next / this.scale - 1);
      this.scale = next;
    },
    rotateLeft(this: any) {
      if (this.cropper && this.cropper.rotate) this.cropper.rotate(-90);
    },
    rotateRight(this: any) {
      if (this.cropper && this.cropper.rotate) this.cropper.rotate(90);
    },
    getCropBlob(this: any, callback?: any) {
      if (this.cropper && this.cropper.getCroppedCanvas) {
        const canvas: any = this.cropper.getCroppedCanvas();
        if (canvas && canvas.toBlob) {
          canvas.toBlob((blob?: any) => callback && callback(blob));
          return;
        }
      }
      if (callback) callback(null);
    },
    getCropData(this: any, callback?: any) {
      if (this.cropper && this.cropper.getCroppedCanvas) {
        const canvas: any = this.cropper.getCroppedCanvas();
        if (canvas && callback) {
          callback(canvas.toDataURL("image/png"));
          return;
        }
      }
      if (callback) callback("");
    }
  },
  render(this: any, createElement?: any) {
    return createElement("div", {
      staticClass: "vue-cropper",
      style: {
        width: "100%",
        height: "100%"
      }
    }, [createElement("img", {
      ref: "image",
      attrs: {
        src: typeof this.img === "string" ? this.img : ""
      },
      style: {
        maxWidth: "100%"
      }
    })]);
  }
};
export default {
  VueCropper
};
