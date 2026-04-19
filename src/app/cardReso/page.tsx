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

export default function CardImage({cardInfo}:Props) {

    const { name, description, photo } = cardInfo;




  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl">
      <div className="absolute inset-0 z-30 aspect-video" />
      <Image
        src={photo || "/placeholder.jpg"}
        alt={name || "image"}
        width={200}
        height={200}
        className="relative z-20 aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>
          {description}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
