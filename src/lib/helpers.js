import toast from "react-hot-toast";
import { errorMsgStyle, successMsgStyle } from "@/constants/toasterConfig";

export const image = (name) => `/image/${name}`;

export const successMsg = async (msg) => {
  const loadingToast = toast.loading("Loading...", successMsgStyle);
  successMsgStyle.id = loadingToast;
  await new Promise((r) => setTimeout(r, 800));
  toast.success(msg, successMsgStyle);
};

export const errorMsg = async (msg) => {
  const loadingToast = toast.loading("Loading...", errorMsgStyle);
  errorMsgStyle.id = loadingToast;
  await new Promise((r) => setTimeout(r, 800));
  toast.error(msg, errorMsgStyle);
};
