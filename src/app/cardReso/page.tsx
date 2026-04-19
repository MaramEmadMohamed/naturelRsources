import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "-/components/ui/card"; 
import Image from "next/image";

type Props = {
  cardInfo: {
    name: string;
    description: string;
    photo?: string;
  };
};

export default function CardImage({ cardInfo }: Props) {

  if (!cardInfo) return null;

  const { name, description, photo } = cardInfo;

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl overflow-hidden">
      
      {/* 🖼️ الـ Container */}
      <div className="relative aspect-video w-full">
        <Image
          src={photo || "/placeholder.jpg"}
          alt={name || "image"}
          fill 
          className="object-cover" 
          sizes="(max-width: 768px) 100vw, 384px" 
        />
      </div>

      <CardHeader>
        <CardTitle className="text-xl font-bold">{name}</CardTitle>
        <CardDescription className="line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}