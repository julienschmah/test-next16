"use client";
import Checkbox from "@/app/components/form/input/Checkbox";
import Input from "@/app/components/form/input/InputField";
import Label from "@/app/components/form/Label";
import Button from "@/app/components/ui/button/Button";
import { EyeCloseIcon, EyeIcon } from "@/app/components/ui/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignInForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const handleLogin = () => {
    // Temporariamente redireciona para configuração do CRM
    router.push("/crm-setup");
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Bem-vindo de volta
        </h1>
        <p className="text-gray-500 text-base leading-relaxed">
          Digite seu email e senha para acessar sua conta
        </p>
      </div>

      <form className="space-y-6" onSubmit={(e) => {
        e.preventDefault();
        handleLogin();
      }}>
        <div>
          <Label htmlFor="email" className="text-gray-700 font-semibold text-sm mb-2 block">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input 
            id="email"
            type="email"
            placeholder="testpartner@test.com" 
            className="mt-0 bg-blue-50 border-blue-200 focus:border-blue-400 focus:ring-blue-500/10 rounded-lg"
          />
        </div>

        <div>
          <Label htmlFor="password" className="text-gray-700 font-semibold text-sm mb-2 block">
            Senha <span className="text-red-500">*</span>
          </Label>
          <div className="relative mt-0">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••"
              className="bg-blue-50 border-blue-200 focus:border-blue-400 focus:ring-blue-500/10 rounded-lg pr-12"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 z-20">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPassword(!showPassword)}
                className="!px-2 !py-1 border-0 bg-transparent hover:bg-transparent text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? (
                  <EyeIcon size={20} />
                ) : (
                  <EyeCloseIcon size={20} />
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3 z-10 relative">
          <Checkbox checked={isChecked} onChange={setIsChecked} />
          <span className="text-sm text-gray-700 font-medium">
            Lembrar-me
          </span>
        </div>

        <Button 
          onClick={handleLogin}
          className="w-full mt-8 py-3 font-semibold tracking-wide rounded-lg shadow-md hover:shadow-lg transition-shadow z-10 relative !text-gray-900" 
          size="md" 
          variant="primary"
        >
          LOGIN
        </Button>
      </form>

      <div className="mt-12 text-center z-10 relative">
        <Link
          href="/login"
          className="text-sm text-gray-500 hover:text-brand-500 transition-colors font-medium"
        >
          Esqueceu a senha?
        </Link>
      </div>
    </div>
  );
}
