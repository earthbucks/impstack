import { $aicon } from "~/util/aicons";
import type { Route } from "./+types/01";

// biome-ignore lint/correctness/noEmptyPattern: <suppress>
export function meta({}: Route.MetaArgs) {
  return [
    { title: "ImpStack" },
    { name: "description", content: "Welcome to ImpStack!" },
  ];
}

export function loader({ context }: Route.LoaderArgs) {
  return { message: context.VALUE_FROM_EXPRESS };
}

export default function Page01({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <img
        src={$aicon("/images/rickbait-300.webp")}
        alt="ImpStack"
        className="w-[100px- mx-auto block h-[100px]"
      />
      <h1 className="text-center text-2xl font-bold">ImpStack</h1>
    </div>
  );
}
