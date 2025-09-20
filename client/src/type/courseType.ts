export interface courseType {
  _id: {
    $oid: string;
  };
  title: string;
  slug: string;
  description: string;
  language: string;
  isPopular: boolean;
  coverImage: string;
  price: number;
  level: {
    label: string;
    slug: string;
  };
  category: {
    label: string;
    slug: string;
  };
  instructor: {
    name: string;
    bio: string;
    profileImage: string;
    channelUrl: string;
    socialMedia: Record<string, string>; // flexible key-value pairs
  };
  whatYouWillLearn: string[];
  videoDetails: {
    duration: string;
    published: string;
    views: string;
  };
  requirements: string[];
  modules: ModuleType[];
}

export interface ModuleType {
  sectionTitle: string;
  lessons: LessonType[];
}

export interface LessonType {
  title: string;
  lessonUrl: string;
  duration: number;
}
