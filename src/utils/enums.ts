export enum FormFields {
  firstName,
  lastName,
  dob,
  email,
  gender,
  contactNumber,
  emergencyContactName,
  emergencyContactNumber,
  surgeryType,
  surgeryLocation,
  surgeon,
  surgeryDate,
  pocAssignedUnder,
  assignPatients,
  assignSubordinates,
  practice,
  role,
  shiftDays,
  shiftStartTime,
  shiftEndTime,
  substitutingFor,
  assignedPoc,
}

export enum ProviderRoleTypes {
  patient = 'PATIENT',
  physician = 'PHYSICIAN',
  poc = 'POC',
  substitute = 'SUBSTITUTE',
  admin = 'ADMIN',
}

export enum RegexType {
  blankText,
  atLeast2Characters,
  atLeast2CharactersWithSpace,
  noNumbers,
  email,
  contactNo,
}

export enum ProfileState {
  all = 'ALL',
  active = 'ACTIVE',
  pending = 'PENDING',
  archived = 'ARCHIVED',
}

export enum UserType {
  Sub = 'Sub',
  Team = 'Team',
}

export enum ColumnSize {
  XS = 50,
  S = 100,
  M = 150,
  L = 200,
  XL = 250,
}

export enum ToastType {
  success,
  error,
  warning,
}

export enum Trend {
  increase,
  decrease,
}

export enum PatientStatus {
  deleted = 'DELETED',
  unarchive = 'ACTIVE',
  archive = 'ARCHIVED',
}

export enum FilterTypes {
  slider = 'slider',
  checkboxGroup = 'checkboxGroup',
  columnSelector = 'columnSelector',
  select = 'select',
  titleBlock = 'titleBlock',
  rangeDatePicker = 'rangeDatePicker',
}

export enum GenderType {
  male = 'Male',
  female = 'Female',
  other = 'Other',
}

export enum SpecialityType {
  hip = 'HIP',
  knee = 'KNEE',
}

export enum PatientConditionType {
  na = 'NA',
  dw = 'DW',
}

export enum PainStatusType {
  low = 'LOW',
  mid = 'MID',
  high = 'HIGH',
}

export enum FilterTab {
  rightPane = 'rightPane',
  leftPane = 'leftPane',
}

export enum SortType {
  asc = 'ASC',
  desc = 'DESC',
}

export enum ViewType {
  table = 'table',
  grid = 'grid',
}

export enum MsgType {
  text = 'TEXT',
  summary = 'SUMMARY',
  image = 'IMAGE',
  patientChatRequest = 'PATIENT_CHAT_REQUEST',
  responseSheet = 'RESPONSE_SHEET',
  pdf = 'PDF',
  endChat = 'END_CHAT',
  recommendation = 'RECOMMENDATION',
}

export enum ChatRolesType {
  ai = 'AI',
  physician = 'PHYSICIAN',
  poc = 'POC',
}

export enum UpdateChatRequestType {
  accept = 'ACCEPT',
  reject = 'REJECT',
  assign = 'ASSIGN',
  endChat = 'END_CHAT',
}

export enum GraphRecordType {
  daily = 'day',
  weekly = 'week',
}

export enum HealthParameterType {
  recovery = 'recovery',
  activity = 'activity',
  diet = 'diet',
  medication = 'medication',
  pain = 'pain',
  sleep = 'sleep',
}

export enum PatientStatusType {
  recovering = 'RECOVERING',
  recovered = 'RECOVERED',
  all = 'ALL',
}

export enum AgeType {
  below20 = 'below20',
  twentyToThirty = '20-30',
  thirtyToForty = '30-40',
  fortyToFifty = '40-50',
  fiftyToSixty = '50-60',
  overSixty = 'over60',
}

export enum AnalyticsFilterType {
  duration = 'duration',
  patientStatus = 'patientStatus',
  gender = 'gender',
  age = 'age',
  surgeryType = 'surgeryType',
  surgeryLocation = 'surgeryLocation',
  dailyPatientStats = 'dailyPatientStats',
  selectedPhysicians = 'selectedPhysicians',
}

export enum ReportingStatsType {
  recovery = 'recovery_score',
  activity = 'activity_score',
  diet = 'diet_score',
  medication = 'medication_score',
  pain = 'pain_score',
  sleep = 'sleep_score',
}

export enum EduResourceTypes {
  preOp = 'PREOP',
  postOp = 'POSTOP',
  guides = 'GUIDE',
  faqs = 'FAQ',
  article = 'ARTICLE',
}

export enum EduResourceActions {
  delete = 'DELETE',
  unarchive = 'UN_ARCHIVE',
  archive = 'ARCHIVE',
}

export enum SurgeryScheduleState {
  current = 'CURRENT',
  pending = 'PENDING',
}

export enum TreatmentStatus {
  pending = 'pending',
  approved = 'approved',
  cancelled = 'cancelled',
  schedule = 'schedule',
  reschedule = 'reschedule'
}
