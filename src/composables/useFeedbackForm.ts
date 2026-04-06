import { reactive, ref } from "vue";
import type { Feedback } from "../types/feedback";

export default function useFeedbackForm() {
<<<<<<< HEAD
=======
  const name = ref("");
  const email = ref("");
  const category = ref("");
  const rating = ref(0);
  const message = ref("");
  const notify = ref(true);
  const isSubmitting = ref(false);
  const showSuccess = ref(false);

>>>>>>> b8341dc (Menghubungkan kode lokal dengan repo GitHub)
  const form = reactive<Feedback>({
    name: "",
    email: "",
    category: "",
    rating: 0,
    message: "",
    notify: true,
  });

<<<<<<< HEAD
  const isSubmitting = ref(false);
  const showSuccess = ref(false);

=======
>>>>>>> b8341dc (Menghubungkan kode lokal dengan repo GitHub)
  const sendRequest = async () => {
    // Wait for 1 sec
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Form submitted with data:", form);
  };

<<<<<<< HEAD
  const reset = () => {
=======
  const reset = async () => {
>>>>>>> b8341dc (Menghubungkan kode lokal dengan repo GitHub)
    form.name = "";
    form.email = "";
    form.category = "";
    form.rating = 0;
    form.message = "";
    form.notify = true;
  };

<<<<<<< HEAD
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
=======
  const handleSubmit = async (event: SubmitEvent) => {
    if (isSubmitting.value) return; //Kalau sudah submit, jangan submit lagi
    isSubmitting.value = true; // Set isSubmitting ke true untuk menonaktifkan tombol submit, agar tidak bisa submit lagi sampai proses selesai

    try {
      await sendRequest(); // Simulate sending request to server
      showSuccess.value = true; // Tampilkan pesan sukses setelah request berhasil
    } catch (error) {
      console.error("Error submitting feedback:", error); // Log error jika terjadi kesalahan saat submit
    } finally {
      isSubmitting.value = false; // Set isSubmitting kembali ke false agar tombol submit bisa digunakan lagi
    }

    reset(); // Reset form setelah submit selesai, baik berhasil maupun gagal
>>>>>>> b8341dc (Menghubungkan kode lokal dengan repo GitHub)
  };

  return {
    form,
    isSubmitting,
    showSuccess,
    handleSubmit,
  };
}
