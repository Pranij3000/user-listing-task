"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUsers } from "../services/services";
import { Profile } from "../types/types";
import { Card, CardTitle, CardContent, CardDescription } from "../components/ui/card";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchAllProfiles = async () => {
      try {
        const res = await getUsers();
        console.log(res.data);

        setProfiles(res.data);
      } catch (err) {
        alert(err);
      }
    };
    fetchAllProfiles();
  }, []);
  return (
    <>
      <section className="homepage">
        <div className="grid grid-cols-6 gap-3">
          {profiles.map((profile, index) => (
            <div
              key={index}
              className="col-span-6 sm:col-span-3 lg:col-span-2"
            >
              <Card className="p-5">
                <CardTitle>{profile.name}</CardTitle>
                <CardDescription>{profile.dob}</CardDescription>
                <CardContent>
                  {profile.address},
                  <Link
                    className="underline hover:no-underline"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </Link>
                  ,
                  <Link
                    className="underline hover:no-underline"
                    href={`tel:${profile.phone}`}
                  >
                    {profile.phone}
                  </Link>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
