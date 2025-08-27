import {
    AspectRatio,
    Button,
    Checkbox,
    Fieldset,
    Flex,
    MultiSelect,
    Pagination,
    Switch,
    Tabs,
    TextInput,
} from "@mantine/core";
import ThemeToggleButton from "./ui/ThemeToggleButton";
import {
    IconPhoto,
    IconMessageCircle,
    IconSettings,
} from "@tabler/icons-react";
import TestForm from "./common/TestForm";
import { notifications } from "@mantine/notifications";
import Notification from "./ui/notifications/Notification";

function Pages() {
    return (
        <div>
            <Flex
                mih={50}
                bg="rgba(0, 0, 0, .3)"
                gap="xl"
                justify="center"
                align="center"
                direction="column"
                wrap="wrap"
            >
                <ThemeToggleButton />
                <Checkbox defaultChecked label="I agree to sell my privacy" />
                <Fieldset legend="Personal information">
                    <TextInput label="Your name" placeholder="Your name" />
                    <TextInput label="Email" placeholder="Email" mt="md" />
                </Fieldset>
                <Switch defaultChecked label="I agree to sell my privacy" />
                <MultiSelect
                    label="Your favorite libraries"
                    placeholder="Pick value"
                    data={["React", "Angular", "Vue", "Svelte"]}
                />
                <Button variant="outline">button</Button>
                <Pagination total={10} />
                <Tabs defaultValue="gallery">
                    <Tabs.List>
                        <Tabs.Tab
                            value="gallery"
                            leftSection={<IconPhoto size={12} />}
                        >
                            Gallery
                        </Tabs.Tab>
                        <Tabs.Tab
                            value="messages"
                            leftSection={<IconMessageCircle size={12} />}
                        >
                            Messages
                        </Tabs.Tab>
                        <Tabs.Tab
                            value="settings"
                            leftSection={<IconSettings size={12} />}
                        >
                            Settings
                        </Tabs.Tab>
                    </Tabs.List>

                    <Tabs.Panel value="gallery">Gallery tab content</Tabs.Panel>

                    <Tabs.Panel value="messages">
                        Messages tab content
                    </Tabs.Panel>

                    <Tabs.Panel value="settings">
                        Settings tab content
                    </Tabs.Panel>
                </Tabs>
                <AspectRatio ratio={16 / 9}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.3063874233135!2d-74.04668908358428!3d40.68924937933441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25090129c363d%3A0x40c6a5770d25022b!2sStatue%20of%20Liberty%20National%20Monument!5e0!3m2!1sen!2sru!4v1644262070010!5m2!1sen!2sru"
                        title="Google map"
                        style={{ border: 0 }}
                    />
                </AspectRatio>
                <TestForm />
                <Notification />
            </Flex>
        </div>
    );
}

export default Pages;
