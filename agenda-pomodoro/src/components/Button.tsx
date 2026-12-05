import type { ButtonHTMLAttributes } from "react";

function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="bg-slate-500 hover:bg-slate-600 transition-colors p-2 rounded-md text-white flex items-center justify-center"
    >
      {props.children}
    </button>
  );
}

export default Button;