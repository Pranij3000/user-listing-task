"use client";
import { useRouter } from "next/navigation";
import { Input } from "@/src/components/ui/input";
import { Field, FieldLabel } from "@/src/components/ui/field";
import { useForm } from "react-hook-form";
import { User } from "@/src/types/types";
import { Button } from "../ui/button";
import { loginUser } from "@/src/services/services";

export default function LoginForm() {
  const router = useRouter();
  const { register, handleSubmit } = useForm<User>();

  const onSubmit = async (data: User) => {
    try {
      const res = await loginUser(data);
      localStorage.setItem("token", res.data.accessToken);
      alert("user logged in. Redirecting to the dashboard");
      router.push("/");
    } catch (error) {
      alert(error);
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-container mt-5">
          <Field className="mb-5">
            <FieldLabel htmlFor="loginEmail">Email</FieldLabel>
            <Input
              type="email"
              id="loginEmail"
              placeholder="Enter your Email"
              {...register("email")}
            />
          </Field>

          <Field className="mb-5">
            <FieldLabel htmlFor="loginPassword">Password</FieldLabel>
            <Input
              type="password"
              id="loginPassowrd"
              placeholder="Enter your password"
              {...register("password")}
            />
          </Field>

          <Button
            type="submit"
            className="cursor-pointer"
          >
            Login
          </Button>
        </div>
      </form>
    </>
  );
}
