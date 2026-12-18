import { Toastr } from "neetoui";
import { toast } from "react-toastify";

export const showErrorToastr = message => {
  const toastId = Toastr.error(message);
  setTimeout(() => {
    toast.dismiss(toastId);
  }, 3000);
};
