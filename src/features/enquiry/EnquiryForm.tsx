import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { EVENTS } from "@/features/events/events";
import { ENQUIRY_EMAIL, enquiryLink, enquirySchema, localDay, type EnquiryValues } from "./enquiry";

export const EnquiryForm = ({ occasion = "" }: { occasion?: string }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { occasion, date: "", guests: "", name: "", message: "" },
  });

  const submit = handleSubmit((values) => {
    window.location.href = enquiryLink(values);
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label="Occasion" error={errors.occasion?.message} className="sm:col-span-2">
        {(field) => (
          <Select {...field} {...register("occasion")}>
            <option value="">Choose one</option>
            {EVENTS.map(({ id, name }) => (
              <option key={id}>{name}</option>
            ))}
          </Select>
        )}
      </Field>
      <Field label="Date (optional)" error={errors.date?.message}>
        {(field) => <Input {...field} {...register("date")} type="date" min={localDay(new Date())} />}
      </Field>
      <Field label="Guests (optional)" error={errors.guests?.message}>
        {(field) => <Input {...field} {...register("guests")} inputMode="numeric" maxLength={5} />}
      </Field>
      <Field label="Your name" error={errors.name?.message} className="sm:col-span-2">
        {(field) => <Input {...field} {...register("name")} autoComplete="name" maxLength={60} />}
      </Field>
      <Field
        label="What do you have in mind? (optional)"
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        {(field) => <Textarea {...field} {...register("message")} rows={4} maxLength={1000} />}
      </Field>
      <div className="sm:col-span-2">
        <Button type="submit">Write the email</Button>
        <p className="mt-3 text-sm text-muted-foreground" role="status">
          {isSubmitSuccessful
            ? "Your email app should now show the message. Press send there."
            : "This opens your email app with the message ready to send."}{" "}
          You can also write to{" "}
          <a href={`mailto:${ENQUIRY_EMAIL}`} className="break-all font-semibold text-magenta underline">
            {ENQUIRY_EMAIL}
          </a>
          .
        </p>
      </div>
    </form>
  );
};
