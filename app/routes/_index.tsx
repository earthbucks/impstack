import type { Route } from "./+types/_index";
import { $aicon } from "~/util/aicons";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Rickbait" },
    { name: "description", content: "Welcome to Rickbait!" },
  ];
}

export function loader({ context }: Route.LoaderArgs) {
  return { message: context.VALUE_FROM_EXPRESS };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <img
        src={$aicon("/images/rickbait-300.webp")}
        alt="Rickbait"
        className="w-[100px- mx-auto block h-[100px]"
      />
      <h1 className="text-center text-2xl font-bold">Rickbait</h1>
    </div>
  );
}
