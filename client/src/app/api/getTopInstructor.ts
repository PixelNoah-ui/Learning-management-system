export interface InstructorResponse {
  _id: string;
  name: string;
  bio: string;
  profileImage: string;
  specialty: string;
  socialMedia: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export async function getTopInstructor(): Promise<InstructorResponse[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/instructors`,
  );
  if (!response.ok) {
    return [];
  }

  const result = await response.json();
  return result.data;
}
