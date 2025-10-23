import { Flex, Text, Button } from "@radix-ui/themes";

export default function LoginPage() {
	return (
		<Flex direction="column" gap="2">
			<Text>Login with Sui</Text>
			<Button>Login</Button>
		</Flex>
	);
}
