import sendEmail from "@/app/api/sendEmail";
import { ContactFormValues } from "@/app/contact/page";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useSendEmail = () => {
  const { mutate, isPending } = useMutation({
    mutationFn: (formData: ContactFormValues) => sendEmail(formData),
    onSuccess: () => {
      toast.success("Email sent successfully", {
        className: "bg-green-600 text-white",
      });
    },
    onError: () => {
      toast.error("Failed to send email");
    },
  });

  return { mutate, isPending };
};
