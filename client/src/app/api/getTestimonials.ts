interface TestimonialType {
  _id: string;
  name: string;
  role: string;
  image: string;
  text: string;
}

export async function getTestimonials(): Promise<TestimonialType[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/testimonials`,
  );

  if (!response.ok) {
    const data = await response.json();
    console.log(data);
    return [];
  }

  const result = await response.json();

  return result.data;
}
