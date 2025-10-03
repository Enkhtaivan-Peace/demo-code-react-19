export type TNotification = {
    id: number;
    name: string;
    description?: string | null;
    ownerId: number;
    createdAt: string;
    updatedAt: string;
    boards?: BoardType[];
    members?: OrganizationMemberType[];
};

export type TUserType = {
    id: number;
    username: string;
    email: string;
    password: string;
    fullName?: string | null;
    avatarUrl?: string | null;
    createdAt: Date;
    updatedAt: Date;
    organizations?: OrganizationType[];
    organizationMemberships?: OrganizationMemberType[];
    boardMemberships?: BoardMemberType[];
    cardMemberships?: any[]; // CardMember entity байвал өөрчлөх
    comments?: any[]; // Comment entity байвал өөрчлөх
    activities?: any[]; // ActivityLog entity байвал өөрчлөх
    ownedNotifications?: TNotification[];
};

export type OrganizationType = {
    id: number;
    name: string;
    description?: string | null;
    owner?: TUserType | null;
    createdAt: Date;
    updatedAt: Date;
    boards?: BoardType[];
    members?: OrganizationMemberType[];
};

export type BoardType = {
    id: number;
    name: string;
    description?: string | null;
    visibility: string;
    archived: boolean;
    organization?: OrganizationType | null;
    createdBy?: TUserType | null;
    createdAt: Date;
    updatedAt: Date;
    members?: BoardMemberType[];
    lists?: ListType[];
};

export type BoardMemberType = {
    id: number;
    board?: BoardType;
    user?: TUserType;
    role: string;
    joinedAt: Date;
};

export type ListType = {
    id: number;
    title: string;
    position: number;
    archived: boolean;
    board?: BoardType;
    cards?: any[]; // Card entity байвал өөрчлөх
    createdAt: Date;
    updatedAt: Date;
};

export type OrganizationMemberType = {
    id: number;
    organization?: OrganizationType;
    user?: TUserType;
    role: string;
    joinedAt: Date;
};
