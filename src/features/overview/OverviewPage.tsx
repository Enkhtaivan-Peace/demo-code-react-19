import LikeButton from "@/ui/LikeButton";
import {
    Card,
    Text,
    Title,
    Container,
    Stack,
    Image,
    SimpleGrid,
} from "@mantine/core";

type TPost = {
    id: number;
    title: string;
    content: string;
    image: string;
};

async function getPosts(): Promise<TPost[]> {
    return Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        title: `Post ${i + 1}`,
        content: `This is the content of post ${
            i + 1
        }. Hydration keeps this interactive.`,
        image: `https://picsum.photos/seed/${i + 1}/600/300`,
    }));
}

async function OverviewPage() {
    const posts = await getPosts();

    return (
        <Container size="lg" py="lg">
            <Title order={1} mb="lg" ta="center">
                SEO Friendly Blog (20 Posts Demo)
            </Title>

            <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
                {posts.map((post) => (
                    <Card
                        key={post.id}
                        shadow="sm"
                        padding="md"
                        radius="md"
                        withBorder
                    >
                        <Card.Section>
                            <Image
                                src={post.image}
                                alt={post.title}
                                height={160}
                            />
                        </Card.Section>

                        <Title order={3} size="h4" mt="sm">
                            {post.title}
                        </Title>

                        <Text mb="sm" size="sm" c="dimmed">
                            {post.content}
                        </Text>

                        <LikeButton postId={post.id} />
                    </Card>
                ))}
            </SimpleGrid>
        </Container>
    );
}

export default OverviewPage;
