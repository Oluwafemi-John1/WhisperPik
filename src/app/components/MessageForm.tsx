"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const MessageForm = () => {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    } else {
      setImage(null);
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle the submit action
    alert("Message: " + message + "\nImage: " + image?.name);
    setMessage("");
    setImage(null);
    setPreview(null);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4">
      <Textarea
        value={message}
        onChange={handleMessageChange}
        placeholder="Enter your anonymous message here..."
        className="border-secondary shadow-sm focus-visible:ring-primary"
      />
      <div>
        <Input
          type="file"
          id="imageUpload"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
        <label
          htmlFor="imageUpload"
          className={cn(
            "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-background hover:bg-secondary/90 h-10 py-2 px-4",
            "cursor-pointer"
          )}
        >
          Upload Image
        </label>
        {preview && (
          <img
            src={preview}
            alt="Image preview"
            className="mt-2 rounded-md object-cover"
            style={{ maxHeight: "100px", maxWidth: "100%" }}
          />
        )}
      </div>
      <Button className="bg-primary text-primary-foreground hover:bg-primary/80 focus:ring-primary">
        Submit
      </Button>
    </form>
  );
};

export default MessageForm;
