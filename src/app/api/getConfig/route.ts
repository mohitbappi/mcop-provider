import { ProviderRoleTypes } from '@/utils/enums';
const physician = ProviderRoleTypes.physician;
const poc = ProviderRoleTypes.poc;
const substitute = ProviderRoleTypes.substitute;
const admin = ProviderRoleTypes.admin;

export async function GET() {
  const apiKey = process.env.OPEN_API_KEY;

  const rolesConfig = {
    //Team Management
    activeUsersTM: {
      physician,
      poc,
      substitute,
      admin,
    },
    pendingUsersTM: {
      physician,
      admin,
    },
    archivedUsersTM: {
      physician,
      poc,
      admin,
    },
    filtersTM: {
      physician,
      poc,
      substitute,
      admin,
    },
    physicianTabTM: {
      physician,
      poc,
      admin,
    },
    pocTabTM: {
      physician,
      poc,
      substitute,
      admin,
    },
    patientTabTM: {
      physician,
      poc,
      substitute,
      admin,
    },
    fdaTabTM: {
      admin,
    },
    icTabTM: {
      admin,
    },
    //Add Profile pop-up
    addProfile: {
      physician,
      poc,
      admin,
    },
    addPatient: {
      physician,
      poc,
      admin,
    },
    addPhysician: {
      admin,
    },
    addAdmin: {
      admin,
    },
    addPoc: {
      admin,
    },
    addFda: {
      admin,
    },
    addIc: {
      admin,
    },
    // Profile Page
    archivePatients: {
      physician,
      poc,
      admin,
    },
    deleteProfiles: {
      admin,
    },
    viewAdminProfile: {
      admin,
    },
    viewPatientProfile: {
      physician,
      poc,
      substitute,
      admin,
    },
    viewPhysicianProfile: {
      physician,
      poc,
      substitute,
      admin,
    },
    viewSubstituteProfile: {
      physician,
      poc,
      substitute,
      admin,
    },
    viewPocProfile: {
      physician,
      poc,
      substitute,
      admin,
    },
    viewFdaProfile: {
      admin,
    },
    viewIcProfile: {
      admin,
    },
    editOwnProfile: {
      physician,
      poc,
      admin,
    },
    editAdminProfile: {
      admin
    },
    editPatientProfile: {
      physician,
      poc,
      admin,
    },
    editPhysicianProfile: {
      admin,
    },
    editSubstituteProfile: {
      admin,
    },
    editPocProfile: {
      admin,
    },
    editFdaProfile: {
      admin,
    },
    editIcProfile: {
      admin,
    },
    //Profile Overlay
    patientProfileOverlay: {
      physician,
      poc,
      substitute,
      admin,
    },
    physicianProfileOverlay: {
      physician,
      poc,
      admin,
    },
    adminProfileOverlay: {
      admin,
    },
    pocProfileOverlay: {
      physician,
      poc,
      substitute,
      admin,
    },
    substituteProfileOverlay: {
      physician,
      poc,
      substitute,
      admin,
    },
    fdaProfileOverlay: {
      admin,
    },
    icProfileOverlay: {
      admin,
    },
    //Communication Management
    activeUsersChatCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    archivedUsersChatCM: {
      physician,
      substitute,
      poc,
      admin,
    },
    pendingUsersListCM: {
      physician,
      poc,
      admin,
    },
    viewAiChatCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    viewPocChatCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    viewPhysicianChatCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    writePhysicianChatCM: {
      physician,
      substitute,
      admin,
    },
    writePocChatCM: {
      poc,
    },
    viewPtRequestSummaryCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    searchInChatCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    downloadChatContentCM: {
      physician,
      poc,
      admin,
    },
    acceptPatientChatRequestCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    reassignPocCM: {
      physician,
      substitute,
      admin,
    },
    endChatCM: {
      physician,
      poc,
      substitute,
      admin,
    },
    viewChatLogCM: {
      physician,
      poc,
      admin,
    },
    //Education Resources
    listingER: {
      physician,
      poc,
      substitute,
      admin,
    },
    addArticleER: {
      physician,
      poc,
      admin,
    },
    addGuideER: {
      physician,
      poc,
      admin,
    },
    addFaqER: {
      physician,
      poc,
      admin,
    },
    reorderFaqItems: {
      physician,
      poc,
      admin,
    },
    manageAllER: {
      admin,
    },
    manageOwnER: {
      physician,
      poc,
      admin,
    },
    userReportSummary: {
      physician,
      poc,
      substitute,
      admin,
    },
    patientAnalytics: {
      physician,
      poc,
      substitute,
      admin,
    },
    clinicAnalytics: {
      physician,
      poc,
      admin,
    },
    roleAndPermissions: {
      admin,
    },
    surgerySchedules: {
      physician,
      poc,
      admin
    },
    //SideBar Tabs
    roleAndPermissionsSB: {
      admin,
    },
    educationResourcesSB: {
      physician,
      poc,
      substitute,
      admin,
    },
    communicationSB: {
      physician,
      poc,
      substitute,
      admin,
    },
    analyticsSB: {
      physician,
      poc,
      admin,
    },
    teamsManagementSB: {
      physician,
      poc,
      substitute,
      admin,
    },
    surgerySchedulesSB: {
      physician,
      poc,
      admin
    }
  };

  return new Response(JSON.stringify({ apiKey, rolesConfig }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
