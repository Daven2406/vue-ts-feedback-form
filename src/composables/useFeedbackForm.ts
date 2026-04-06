import { reactive, ref } from "vue";
import type { Feedback } from "../types/feedback";

export default function useFeedbackForm() {
  const form = reactive<Feedback>({
    name: "",
    email: "",
    category: "",
    rating: 0,
    message: "",
    notify: true,
  });

  const isSubmitting = ref(false);
  const showSuccess = ref(false);

  const sendRequest = async () => {
    // Wait for 1 sec
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Form submitted with data:", form);
  };

  const reset = () => {
    form.name = "";
    form.email = "";
    form.category = "";
    form.rating = 0;
    form.message = "";
    form.notify = true;
  };

  const handleSubmit = async () => {
    if (isSubmitting.value) return;
    isSubmitting.value = true;

    try {
      await sendRequest();
      showSuccess.value = true;
    } catch (error) {
      console.error("Error submitting feedback:", error);
    } finally {
      isSubmitting.value = false;
    }

    reset();
  };

  return {
    form,
    isSubmitting,
    showSuccess,
    handleSubmit,
  };
}
