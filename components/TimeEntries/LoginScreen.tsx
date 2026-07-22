"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { useChronosSession } from "@/context/chronos-session";

const LoginScreen = () => {
  const { users, login } = useChronosSession();

  return (
    <div className="loop-main-content flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">Chronos</CardTitle>
          <CardDescription>
            Pick your name to log your hours. No password needed.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {users.map((user) => (
            <Button
              key={user.id}
              variant="outline"
              className="w-full justify-start"
              onClick={() => login(user.id)}
            >
              <span className="mr-2 flex size-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                {user.initials}
              </span>
              {user.name}
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginScreen;
