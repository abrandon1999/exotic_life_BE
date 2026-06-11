function getMessage(message: string): string {
  const greeting: string = "Hello";
  return `${greeting} ${message}!!`;
}

console.log(getMessage("typescript World at large"));
