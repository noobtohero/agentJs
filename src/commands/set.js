export const description = "Set a configuration value. /set [key] [value]";

export default async function set(args) {
  if (args.length < 2) {
    return "Usage: /set [key] [value]";
  }
  const [key, ...value] = args;
  await new Promise((resolve) => setTimeout(resolve, 1000)); //mockup async operation
  return `Setting: ${key} = ${value.join(" ")}`;
}