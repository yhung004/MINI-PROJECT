export interface ItemReport {
        id: number;
        title: string;
        description: string;
        type: 'lost' | 'found'; // 'lost' or 'found'
        imageUrl: string;
        dateReported: string;
        approved: boolean;
        reporterId: number; // links to User.id
        location: string;
        contactInfo?: string | number; // could be phone number or email
        solved?: boolean; // optional, to mark if the report has been resolved
      
}
