"use client";

import { Field, FieldLabel } from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import { useForm } from "react-hook-form";
import { Button } from "@/src/components/ui/button";
import { registerUser } from "../../services/services";
import { User } from "@/src/types/types";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const { register, handleSubmit } = useForm<User>();
  const router = useRouter();

  const onSubmit = async (data: User) => {
    console.log(data);

    try {
      const res = await registerUser(data);
      alert("User Stored successfully. Redirecting to Login page");
      router.push("/login");
    } catch (error) {
      alert("Error! try again");
    }
  };
  return (
    <form
      action=""
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="form-container mt-5">
        <Field className="mb-5">
          <FieldLabel htmlFor="email">Email:</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            {...register("email")}
          />
        </Field>
        <Field className="mb-5">
          <FieldLabel htmlFor="password">Email:</FieldLabel>
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            {...register("password")}
          />
        </Field>
        <Button
          type="submit"
          className="cursor-pointer"
        >
          Register
        </Button>
      </div>
    </form>
  );
}
