export interface Data {
  provider_id: string;
  first_name: string;
  last_name: string;
  profile_image: string;
}

export interface ParsedPOCsForPhysicianParserResponse {
  data: POCsForPhysicianParsedData[];
}

export interface POCsForPhysicianParsedData {
  providerId: string;
  firstName: string;
  lastName: string;
  profileImage: string;
}
