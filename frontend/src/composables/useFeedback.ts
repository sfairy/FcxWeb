import { message, notification, confirm } from "@/utils/feedback";

export function useFeedback() {
  return { message, notification, confirm };
}

export { message, notification, confirm };
export default useFeedback;
