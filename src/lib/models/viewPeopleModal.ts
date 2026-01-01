export interface ViewPeopleModalProps {
  peopleList: People[];
}

export interface People {
  image: string;
  role: string;
  name: string;
  lastViewed: string;
}
