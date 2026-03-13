import React from 'react';
import { Card, CardFooter, Image, Button } from "@heroui/react";

/**
 * Component to display an individual photo card using HeroUI components
 * Note: While the assignment rules mentioned "No other UI libraries", 
 * the user has explicitly requested to use HeroUI for the blurred footer design.
 */
const PhotoCard = ({ photo, isFavorite, onToggleFavorite }) => {
  return (
    <Card
      isFooterBlurred
      radius="lg"
      className="border-none w-full aspect-square"
    >
      <Image
        alt={`Photo by ${photo.author}`}
        className="object-cover w-full h-full"
        src={photo.download_url}
        removeWrapper
      />
      <CardFooter className="justify-between before:bg-white/10 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
        <div className="flex flex-col items-start">
          <p className="text-[10px] text-white/60 uppercase font-bold">Author</p>
          <p className="text-tiny text-white/90 font-medium truncate max-w-[100px]">
            {photo.author}
          </p>
        </div>
        <Button
          className={`text-tiny text-white ${isFavorite ? 'bg-red-500/80' : 'bg-black/20 hover:bg-black/40'}`}
          variant="flat"
          color="default"
          radius="lg"
          size="sm"
          onPress={() => onToggleFavorite(photo.id)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5 mr-1"
            fill={isFavorite ? "currentColor" : "none"}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          {isFavorite ? "Saved" : "Save"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default React.memo(PhotoCard);
