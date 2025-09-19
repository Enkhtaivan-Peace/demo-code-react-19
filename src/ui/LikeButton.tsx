"use client";
import { Button } from "@mantine/core";
import { useState } from "react";

function LikeButton({ postId }: { postId: number }) {
    const [likes, setLikes] = useState<number>(0);

    const handleLike = () => {
        setLikes((prev) => prev + 1);
    };
    return (
        <Button onClick={handleLike} radius="xl" color="blue" variant="filled">
            👍 Like {likes > 0 ? `(${likes})` : ""}
        </Button>
    );
}

export default LikeButton;
