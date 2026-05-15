export const description = "is a test command to check if the command system is working. Usage: /xxx [message]";

export default async function xxx(args) {
  if (args.length < 1) {
    return "Usage: /xxx [message]";
  }
  const [message] = args;
  await new Promise((resolve) => setTimeout(resolve, 1000)); //mockup async operation
  return `Test message: ${message || "Hello, World!"}`;
}