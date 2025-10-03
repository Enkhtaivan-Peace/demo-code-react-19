// src/pages/LoginPage.tsx
import { useState } from "react";
import { z } from "zod";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import {
    TextInput,
    PasswordInput,
    Button,
    Paper,
    Title,
    Text,
    Container,
    Stack,
} from "@mantine/core";
import { useGeneral } from "@/common/GeneralProvider";
import { Navigate } from "react-router-dom";

// Zod schema
const loginSchema = z.object({
    email: z.string().min(1, "И-мэйл оруулна уу").email("И-мэйл буруу байна"),
    password: z.string().min(6, "Нууц үг дор хаяж 6 тэмдэгт байх ёстой"),
});

export default function LoginPage() {
    // const { isAuthenticated } = useGeneral();
    const isAuthenticated = true;
    if (isAuthenticated) {
        return <Navigate to="/dashboard" />;
    }
    const [loading, setLoading] = useState(false);

    // Uncontrolled form with Zod
    const form = useForm({
        initialValues: {
            email: "",
            password: "",
        },
        validate: zod4Resolver(loginSchema),
    });

    const handleSubmit = async (values: typeof form.values) => {
        setLoading(true);
        try {
            console.log("Login data:", values);
            alert("Амжилттай нэвтэрлээ!");
        } catch (error) {
            alert("Нэвтрэхэд алдаа гарлаа");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container size={420} my={40}>
            <Title size="sm">Нэвтрэх</Title>
            <Text color="dimmed" size="sm" mt={5}>
                Та өөрийн акаунтаар нэвтэрнэ үү
            </Text>

            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            label="И-мэйл"
                            placeholder="example@mail.com"
                            {...form.getInputProps("email")}
                        />
                        <PasswordInput
                            label="Нууц үг"
                            placeholder="********"
                            {...form.getInputProps("password")}
                        />
                        <Button type="submit" fullWidth loading={loading}>
                            Нэвтрэх
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}
