'use client';

import Image from 'next/image';

import { BookResultType } from '@/lib/types';
import { Card, CardContent, CardFooter } from './ui/card';

type ResultItemProps = {
  result: BookResultType;
};

export default function ResultItem({ result }: ResultItemProps) {
  const { id, volumeInfo } = result;
  const title = volumeInfo.title || 'No Title Found';
  const imgSource = volumeInfo.imageLinks?.smallThumbnail || '/no-image.jpg';

  return (
    <Card className="flex flex-col grow items-center text-center">
      <CardContent>
        <Image
          src={imgSource}
          alt={`${title} - ${id}`}
          width={100}
          height={100}
        />
      </CardContent>
      <CardFooter className="grow">
        <h3 className="text-xl font-bold">{title}</h3>
      </CardFooter>
    </Card>
  );
}
