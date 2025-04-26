"use client";

import MessageForm from "./components/MessageForm";

const Home = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen py-12 bg-background">
      <h1 className="text-4xl font-bold mb-4 text-foreground">
        WhisperPic
      </h1>
      <MessageForm />
    </main>
  );
};

export default Home;
