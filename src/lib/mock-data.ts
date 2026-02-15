import { BookOpen, Building2, Calendar, CheckCircle2, ClipboardList, CreditCard, FileText, Globe, GraduationCap, LayoutDashboard, LineChart, MapPin, RefreshCw, Settings, Shield, Ticket, User, Users } from "lucide-react";

// =============================================
// INTERFACES
// =============================================

export interface Role {
    id: string;
    name: string;
    permissions: string[]; // page keys the role can access
}

export interface UserData {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    facebook: string;
    status: 'active' | 'inactive';
    role: 'student' | 'teacher' | 'admin' | 'sale';
    roleId?: string; // custom Role id
    avatar?: string;
    bio?: string;
    education?: { degree: string; school: string; year: string }[];
    experience?: { position: string; company: string; duration: string }[];
    specialties?: string[];
}

export interface Course {
    id: string;
    code: string;
    title: string;
    description: string;
    fullDescription?: string;
    level: 'Basic' | 'Advanced' | 'Professional';
    thumbnail: string;
    price: number;
    duration: string;
    totalStudents: number;
    rating: number;
    modules: number;
    benefits?: string[];
    curriculumOverview?: { title: string; content: string }[];
    targetAudience?: string[];
}

export interface ClassSchedule {
    daysOfWeek: string[]; // e.g. ['Mon', 'Wed', 'Fri']
    sessionsPerWeek: number;
    timeSlot: string; // e.g. '18:00 - 20:00'
}

export interface Class {
    id: string;
    code: string;
    courseId: string;
    instructorId: string;
    startDate: string;
    endDate: string;
    schedule: string;
    classSchedule?: ClassSchedule;
    mode: 'Offline' | 'Online' | 'Hybrid';
    branch: 'HCM' | 'HN' | 'DN';
    status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled' | 'WaitingApproval';
    students: string[];
    minStudents: number; // minimum students to open class
}

export interface Lead {
    id: string;
    name: string;
    email: string;
    phone: string;
    courseInterest: string;
    branch: 'HCM' | 'HN' | 'DN';
    source: 'Facebook' | 'Website' | 'Referral' | 'Other';
    status: 'New' | 'Contacted' | 'Interested' | 'Deposit' | 'Paid' | 'Converted';
    type: 'trial' | 'direct'; // trial = học trải nghiệm
    salesRepId: string;
    createdAt: string;
    notes: string;
}

export interface Branch {
    id: string;
    name: string;
    code: string;
    address: string;
    phone: string;
    managerId: string;
}

export interface TrialClass {
    id: string;
    courseId: string;
    teacherId: string;
    date: string;
    time: string;
    location: string;
    branch: 'HCM' | 'HN' | 'DN';
    students: string[]; // lead IDs
    status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface Enrollment {
    id: string;
    leadId: string;
    studentId?: string; // after conversion
    courseId: string;
    step: 'trial' | 'consulting' | 'paid' | 'waiting' | 'enrolled';
    trialClassId?: string;
    paidAt?: string;
    classId?: string; // assigned class after enrollment
    createdAt: string;
}

export interface WaitingList {
    id: string;
    courseId: string;
    branch: 'HCM' | 'HN' | 'DN';
    students: string[]; // enrollment IDs
    suggestedOpen: boolean;
    minStudentsToOpen: number;
}

export interface TicketData {
    id: string;
    type: 'class_open' | 'teacher_leave' | 'schedule_change' | 'general';
    from: string; // user ID
    fromRole: string;
    subject: string;
    message: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
    respondedAt?: string;
    response?: string;
}

export interface AttendanceRecord {
    studentId: string;
    present: boolean;
}

export interface Attendance {
    id: string;
    classId: string;
    sessionDate: string;
    records: AttendanceRecord[];
    markedBy: string; // teacher ID
}

export interface TeacherWorklog {
    id: string;
    teacherId: string;
    date: string;
    classId?: string;
    trialClassId?: string;
    type: 'regular' | 'trial';
    hours: number;
    description: string;
}

export interface ReupSale {
    id: string;
    studentId: string;
    currentCourseId: string;
    suggestedCourseId: string;
    status: 'suggested' | 'contacted' | 'consulting' | 'registered' | 'completed';
    salesRepId: string;
    createdAt: string;
    notes: string;
}

// =============================================
// CURRICULUM & R&D (Expanded)
// =============================================
export interface Folder {
    id: string;
    name: string;
    parentId: string | null;
    createdAt: string;
}

export interface Resource {
    id: string;
    title: string;
    type: 'video' | 'pdf' | 'image' | 'link';
    url: string;
    size?: string;
    tags: string[];
    folderId: string | null; // null = root
    uploadedBy: string;
    createdAt: string;
}

export interface LearningOutcome {
    id: string;
    code: string;
    description: string;
    bloomLevel: 'Remember' | 'Understand' | 'Apply' | 'Analyze' | 'Evaluate' | 'Create';
}

export interface Session {
    id: string;
    curriculumId: string;
    title: string;
    description: string;
    order: number;
    duration: string; // e.g. "2 hours"
    materials: Resource[]; // Linked to Resource/DAM
    homework: { title: string; description: string }[];
    learningOutcomes: string[]; // IDs of LearningOutcome
}

export interface Curriculum {
    id: string;
    courseId: string;
    title: string;
    description: string;
    version: string; // e.g., "1.0", "1.1"
    status: 'Draft' | 'Active' | 'Archived';
    sessions: Session[];
    updatedAt: string;
    authorId: string; // R&D user ID
}

export const learningOutcomes: LearningOutcome[] = [
    { id: 'lo1', code: 'RVT-01', description: 'Understand BIM concepts and Revit interface', bloomLevel: 'Understand' },
    { id: 'lo2', code: 'RVT-02', description: 'Create and modify basic building elements (Walls, Doors, Windows)', bloomLevel: 'Apply' },
    { id: 'lo3', code: 'RVT-03', description: 'Manage project views and sheets', bloomLevel: 'Apply' },
    { id: 'lo4', code: 'DYN-01', description: 'Analyze complex geometry logic', bloomLevel: 'Analyze' },
];

export const folders: Folder[] = [
    { id: 'f1', name: 'Revit 2024', parentId: null, createdAt: '2023-10-01' },
    { id: 'f2', name: 'Dynamo Scripts', parentId: null, createdAt: '2023-10-01' },
    { id: 'f3', name: 'Textures & Materials', parentId: 'f1', createdAt: '2023-10-02' },
    { id: 'f4', name: 'Sample Projects', parentId: 'f1', createdAt: '2023-10-05' },
];

export const resources: Resource[] = [
    { id: 'res1', title: 'Revit 2024 Intro Slides', type: 'pdf', url: 'intro_v1.pdf', size: '2.5MB', tags: ['slide', 'basics'], folderId: 'f1', uploadedBy: 'u18', createdAt: '2023-10-01' },
    { id: 'res2', title: 'Wall Creation Tutorial', type: 'video', url: 'wall_creation.mp4', size: '150MB', tags: ['tutorial', 'modeling'], folderId: 'f1', uploadedBy: 'u18', createdAt: '2023-10-05' },
    { id: 'res3', title: 'Sample Project Grid', type: 'image', url: 'grid_sample.jpg', size: '0.5MB', tags: ['reference', 'setup'], folderId: 'f4', uploadedBy: 'u18', createdAt: '2023-10-02' },
    { id: 'res4', title: 'Door Family Guide', type: 'pdf', url: 'door_family.pdf', size: '1.2MB', tags: ['guide', 'family'], folderId: null, uploadedBy: 'u18', createdAt: '2023-10-10' },
];

export const curriculums: Curriculum[] = [
    {
        id: 'cur1', courseId: 'c1', title: 'Giáo trình Revit Architecture 2024', description: 'Giáo trình chuẩn cho khóa Revit Masterclass',
        version: '1.0', status: 'Active', updatedAt: '2023-11-01', authorId: 'u18',
        sessions: [
            {
                id: 's1', curriculumId: 'cur1', title: 'Buổi 1: Giới thiệu giao diện & Tư duy BIM', description: 'Làm quen với môi trường làm việc Revit, thiết lập project.', order: 1, duration: '2h',
                materials: [
                    { id: 'res1', title: 'Slide bài giảng', url: 'intro.pdf', type: 'pdf', tags: [], folderId: 'f1', uploadedBy: 'u18', createdAt: '' }
                ],
                homework: [{ title: 'Thiết lập lưới trục & Cao độ', description: 'Tạo file mới, setup levels và grids theo file Cad mẫu.' }],
                learningOutcomes: ['lo1']
            },
            {
                id: 's2', curriculumId: 'cur1', title: 'Buổi 2: Dựng hình Tường, Cột, Sàn', description: 'Các công cụ dựng hình cơ bản.', order: 2, duration: '2h',
                materials: [
                    { id: 'res2', title: 'Video hướng dẫn tường', url: 'wall-basic.mp4', type: 'video', tags: [], folderId: 'f1', uploadedBy: 'u18', createdAt: '' }
                ],
                homework: [{ title: 'Dựng khung nhà phố', description: 'Hoàn thiện hệ tường cột sàn tầng 1.' }],
                learningOutcomes: ['lo2']
            },
            {
                id: 's3', curriculumId: 'cur1', title: 'Buổi 3: Family cơ bản & Cửa', description: 'Cách load và chỉnh sửa family cửa.', order: 3, duration: '2h',
                materials: [], homework: [], learningOutcomes: ['lo2']
            }
        ]
    }
];

// =============================================
// ROLES (Updated)
// =============================================
export const roles: Role[] = [
    {
        id: 'role1',
        name: 'Super Admin',
        permissions: ['dashboard', 'courses', 'classes', 'teachers', 'students', 'branches', 'finance', 'roles', 'tickets', 'settings']
    },
    {
        id: 'role2',
        name: 'Academic Manager',
        permissions: ['dashboard', 'courses', 'classes', 'teachers', 'students']
    },
    {
        id: 'role3',
        name: 'Sales Manager',
        permissions: ['crm_dashboard', 'leads', 'pipeline', 'trial_classes', 'reup_sale', 'reports']
    },
    {
        id: 'role4',
        name: 'Sales Staff',
        permissions: ['crm_dashboard', 'leads', 'pipeline', 'trial_classes']
    },
    {
        id: 'role5',
        name: 'Finance Officer',
        permissions: ['dashboard', 'finance']
    },
    { id: 'role6', name: 'R&D Specialist', permissions: ['rnd_dashboard', 'curriculum'] },
];

// =============================================
// BRANCHES
// =============================================
export const branches: Branch[] = [
    { id: 'b1', name: 'Ho Chi Minh', code: 'HCM', address: '123 Le Loi, District 1, HCM', phone: '0281234567', managerId: 'u3' },
    { id: 'b2', name: 'Ha Noi', code: 'HN', address: '456 Kim Ma, Ba Dinh, HN', phone: '0241234567', managerId: 'u3' },
    { id: 'b3', name: 'Da Nang', code: 'DN', address: '789 Nguyen Van Linh, Thanh Khe, DN', phone: '0231234567', managerId: 'u3' },
];

// =============================================
// USERS (Update with R&D)
// =============================================
export const users: UserData[] = [
    { id: 'u18', name: 'R&D User (Tuan)', email: 'rnd.tuan@vinacon.edu.vn', phone: '0988888888', address: 'VP Vinacon', facebook: '', status: 'active', role: 'admin', roleId: 'role6', avatar: 'https://ui-avatars.com/api/?name=Tuan&background=random' },
    // Students
    { id: 'u1', name: 'Nguyen Van A', email: 'nguyenvana@gmail.com', phone: '0901234567', address: '12 Nguyen Trai, Q1, HCM', facebook: 'fb.com/nguyenvana', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random' },
    { id: 'u5', name: 'Pham Thi E', email: 'phamthie@gmail.com', phone: '0905678901', address: '45 Le Van Sy, Q3, HCM', facebook: 'fb.com/phamthie', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Pham+Thi+E&background=random' },
    { id: 'u6', name: 'Vo Van F', email: 'vovanf@gmail.com', phone: '0906789012', address: '78 Tran Hung Dao, Q5, HCM', facebook: 'fb.com/vovanf', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Vo+Van+F&background=random' },
    { id: 'u7', name: 'Dang Thi G', email: 'dangthig@gmail.com', phone: '0907890123', address: '234 Ly Thuong Kiet, HN', facebook: 'fb.com/dangthig', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Dang+Thi+G&background=random' },
    { id: 'u8', name: 'Bui Van H', email: 'buivanh@gmail.com', phone: '0908901234', address: '567 Nguyen Van Linh, DN', facebook: 'fb.com/buivanh', status: 'inactive', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Bui+Van+H&background=random' },
    { id: 'u9', name: 'Hoang Thi I', email: 'hoangthii@gmail.com', phone: '0909012345', address: '89 Bach Dang, DN', facebook: 'fb.com/hoangthii', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Hoang+Thi+I&background=random' },
    { id: 'u13', name: 'Tran Van M', email: 'tranvanm@gmail.com', phone: '0913456789', address: '111 Hai Ba Trung, Q1, HCM', facebook: 'fb.com/tranvanm', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Tran+Van+M&background=random' },
    { id: 'u14', name: 'Le Thi N', email: 'lethin@gmail.com', phone: '0914567890', address: '222 Phan Xich Long, PN, HCM', facebook: 'fb.com/lethin', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Le+Thi+N&background=random' },
    { id: 'u15', name: 'Nguyen Van O', email: 'nguyenvano@gmail.com', phone: '0915678901', address: '333 Cach Mang T8, Q10, HCM', facebook: 'fb.com/nguyenvano', status: 'inactive', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+O&background=random' },
    { id: 'u16', name: 'Phan Thi P', email: 'phanthip@gmail.com', phone: '0916789012', address: '444 Le Dai Hanh, HN', facebook: 'fb.com/phanthip', status: 'active', role: 'student', avatar: 'https://ui-avatars.com/api/?name=Phan+Thi+P&background=random' },

    // Teachers
    {
        id: 'u2',
        name: 'Trần Thị B',
        email: 'tranthib@vinacon.edu.vn',
        phone: '0912345678',
        address: '56 Võ Văn Tần, Q3, HCM',
        facebook: 'fb.com/tranthib',
        status: 'active',
        role: 'teacher',
        avatar: 'https://ui-avatars.com/api/?name=Tran+Thi+B&background=random',
        bio: 'Chuyên gia BIM với hơn 10 năm kinh nghiệm triển khai các dự án quy mô lớn.',
        education: [
            { degree: 'Thạc sĩ Kiến trúc', school: 'Đại học Kiến trúc TP.HCM', year: '2015' },
            { degree: 'Chứng chỉ BIM Manager Quốc tế', school: 'Autodesk', year: '2018' }
        ],
        experience: [
            { position: 'BIM Manager', company: 'Coteccons', duration: '2018 - Nay' },
            { position: 'Kiến trúc sư chủ trì', company: 'Hòa Bình Corp', duration: '2015 - 2018' }
        ],
        specialties: ['Revit Architecture', 'BIM Coordination', 'Project Management']
    },
    { id: 'u10', name: 'Nguyen Hoang K', email: 'nguyenhoangk@vinacon.edu.vn', phone: '0910123456', address: '12 Hoang Hoa Tham, HN', facebook: 'fb.com/nguyenhoangk', status: 'active', role: 'teacher', avatar: 'https://ui-avatars.com/api/?name=Nguyen+Hoang+K&background=random' },
    { id: 'u11', name: 'Le Minh L', email: 'leminhl@vinacon.edu.vn', phone: '0911234567', address: '34 Phan Dang Luu, BT, HCM', facebook: 'fb.com/leminhl', status: 'inactive', role: 'teacher', avatar: 'https://ui-avatars.com/api/?name=Le+Minh+L&background=random' },
    { id: 'u17', name: 'Vu Quoc Q', email: 'vuquocq@vinacon.edu.vn', phone: '0917890123', address: '55 Nguyen Du, HN', facebook: 'fb.com/vuquocq', status: 'active', role: 'teacher', avatar: 'https://ui-avatars.com/api/?name=Vu+Quoc+Q&background=random' },

    // Admin
    { id: 'u3', name: 'Admin User', email: 'admin@vinacon.edu.vn', phone: '0920000001', address: 'Vinacon HQ, Q1, HCM', facebook: '', status: 'active', role: 'admin', roleId: 'role1', avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=random' },

    // Sales
    { id: 'u4', name: 'Sales Rep (Lan)', email: 'sales.lan@vinacon.edu.vn', phone: '0930000001', address: '12 Nguyen Hue, Q1, HCM', facebook: 'fb.com/saleslan', status: 'active', role: 'sale', roleId: 'role4', avatar: 'https://ui-avatars.com/api/?name=Sale+Lan&background=random' },
    { id: 'u12', name: 'Sales Rep (Minh)', email: 'sales.minh@vinacon.edu.vn', phone: '0930000002', address: '99 Le Loi, Q1, HCM', facebook: 'fb.com/salesminh', status: 'active', role: 'sale', roleId: 'role4', avatar: 'https://ui-avatars.com/api/?name=Sale+Minh&background=random' },
];

// =============================================
// COURSES
// =============================================
export const courses: Course[] = [
    {
        id: 'c1', code: 'RVT', title: 'Revit Architecture Masterclass',
        description: 'Comprehensive guide to Revit Architecture from basic to advanced.',
        fullDescription: 'Khóa học Revit Architecture Masterclass được thiết kế để cung cấp cho học viên những kiến thức từ cơ bản đến nâng cao về BIM và phần mềm Revit. Học viên sẽ được hướng dẫn qua các dự án thực tế, từ việc thiết lập dự án ban đầu đến việc triển khai hồ sơ bản vẽ thi công hoàn chỉnh.',
        level: 'Professional',
        thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=60',
        price: 5000000, duration: '3 tháng', totalStudents: 120, rating: 4.8, modules: 12,
        benefits: [
            'Làm chủ công cụ Revit Architecture 2024',
            'Hiểu sâu về quy trình phối hợp BIM',
            'Triển khai hồ sơ kỹ thuật thi công chuyên nghiệp',
            'Cấp chứng chỉ hoàn thành từ Vinacon Tech'
        ],
        curriculumOverview: [
            { title: 'Chương 1: Giới thiệu về BIM và Revit', content: 'Khái niệm BIM, giao diện Revit, thiết lập dự án ban đầu.' },
            { title: 'Chương 2: Dựng hình kiến trúc cơ bản', content: 'Tường, cột, sàn, mái, cửa đi và cửa sổ.' },
            { title: 'Chương 3: Family và thư viện', content: 'Cách tạo và quản lý các Family 2D và 3D.' },
            { title: 'Chương 4: Triển khai hồ sơ bản vẽ', content: 'Tạo View, Sheet, Annotations và xuất file.' }
        ],
        targetAudience: ['Sinh viên ngành xây dựng, kiến trúc', 'Kỹ sư, kiến trúc sư muốn chuyển đổi sang BIM', 'Người muốn nâng cao kỹ năng triển khai dự án']
    },
    {
        id: 'c2', code: 'DYN', title: 'Dynamo Visual Programming',
        description: 'Automate your Revit workflows with Dynamo.',
        fullDescription: 'Dynamo là công cụ lập trình trực quan mạnh mẽ giúp tự động hóa các tác vụ lặp đi lặp lại trong Revit. Khóa học này giúp bạn tư duy thuật toán và xây dựng các script hỗ trợ công việc nhanh chóng và chính xác hơn.',
        level: 'Advanced',
        thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
        price: 3500000, duration: '2 tháng', totalStudents: 85, rating: 4.9, modules: 8,
        benefits: [
            'Tự động hóa các tác vụ Revit phức tạp',
            'Tư duy lập trình trực quan chuyên nghiệp',
            'Tạo các script xử lý dữ liệu hàng loạt',
            'Tiết kiệm 50-70% thời gian triển khai dự án'
        ],
        curriculumOverview: [
            { title: 'Chương 1: Tư duy lập trình trực quan', content: 'Cấu trúc Dynamo, Nodes, Wires và cách quản lý dữ liệu.' },
            { title: 'Chương 2: Xử lý List và Logic', content: 'Các phép toán trên danh sách, lọc và sắp xếp dữ liệu.' },
            { title: 'Chương 3: Tương tác với Revit Elements', content: 'Get/Set Parameters, tạo Element tự động.' },
            { title: 'Chương 4: Dự án thực tế', content: 'Xây dựng các script tự động hóa đặt dầm, sàn, ghi chú.' }
        ],
        targetAudience: ['Kỹ sư, kiến trúc sư đã sử dụng Revit', 'BIM Coordinator, BIM Manager', 'Người muốn tối ưu hóa quy trình làm việc']
    },
    {
        id: 'c3', code: 'ACAD', title: 'AutoCAD Professional',
        description: 'Master 2D drafting and 3D modeling with AutoCAD.',
        fullDescription: 'Khóa học AutoCAD Professional cung cấp kỹ năng vẽ kỹ thuật 2D chuẩn quốc tế và làm quen với mô hình 3D cơ bản. Đây là nền tảng không thể thiếu cho bất kỳ ai làm việc trong ngành kỹ thuật.',
        level: 'Basic',
        thumbnail: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&auto=format&fit=crop&q=60',
        price: 2500000, duration: '1.5 tháng', totalStudents: 300, rating: 4.7, modules: 6,
        benefits: [
            'Sử dụng thành thạo AutoCAD 2D/3D',
            'Kỹ năng trình bày bản vẽ đúng tiêu chuẩn',
            'Quản lý Layer, Block, Xref chuyên nghiệp',
            'Tốc độ vẽ và xử lý bản vẽ nhanh chóng'
        ],
        curriculumOverview: [
            { title: 'Chương 1: Công cụ vẽ và hiệu chỉnh 2D', content: 'Lệnh vẽ cơ bản, truy bắt điểm, quản lý lớp.' },
            { title: 'Chương 2: Ghi chú và Kích thước', content: 'Text style, Dimension style, Table và Leader.' },
            { title: 'Chương 3: Quản lý bản vẽ nâng cao', content: 'Dynamic Block, Sheet Set Manager, Xref.' },
            { title: 'Chương 4: In ấn và xuất bản', content: 'Thiết lập Layout, Plot style và xuất PDF.' }
        ],
        targetAudience: ['Người mới bắt đầu học vẽ kỹ thuật', 'Kỹ thuật viên, công nhân kỹ thuật', 'Sinh viên năm nhất các khối ngành kỹ thuật']
    },
    {
        id: 'c4', code: 'NAV', title: 'Navisworks Manage',
        description: 'Learn clash detection, 4D simulation, and project review with Navisworks.',
        fullDescription: 'Navisworks là phần mềm hàng đầu để kiểm soát xung đột và mô phỏng tiến độ thi công. Khóa học giúp bạn quản lý dự án BIM một cách toàn diện từ khâu thiết kế đến thi công.',
        level: 'Advanced',
        thumbnail: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=60',
        price: 4000000, duration: '2 tháng', totalStudents: 45, rating: 4.6, modules: 8,
        benefits: [
            'Kiểm soát xung đột (Clash Detection) chuyên sâu',
            'Lập mô phỏng tiến độ thi công 4D',
            'Bóc tách khối lượng (Quantification) từ mô hình',
            'Tổ chức họp phối hợp BIM hiệu quả'
        ],
        curriculumOverview: [
            { title: 'Chương 1: Tổng quan và Hợp nhất mô hình', content: 'Append, Merge mô hình từ nhiều bộ môn khác nhau.' },
            { title: 'Chương 2: Kiểm soát xung đột', content: 'Thiết lập quy tắc kiểm tra, xuất báo cáo xung đột.' },
            { title: 'Chương 3: Mô phỏng 4D và Timeliner', content: 'Liên kết mô hình với tiến độ thi công thực tế.' },
            { title: 'Chương 4: Review và Markup', content: 'Ghi chú, đo đạc và tạo hoạt cảnh thuyết trình.' }
        ],
        targetAudience: ['Kỹ sư quản lý dự án, giám sát thi công', 'BIM Coordinator, BIM Manager', 'Người làm công tác đấu thầu và lập tiến độ']
    },
];

// =============================================
// CLASSES
// =============================================
export const classes: Class[] = [
    {
        id: 'cl1', code: 'HCM-RVT-PRO01-OFF', courseId: 'c1', instructorId: 'u2',
        startDate: '2023-11-01', endDate: '2024-02-01',
        schedule: 'Mon-Wed-Fri 18:00-20:00',
        classSchedule: { daysOfWeek: ['Mon', 'Wed', 'Fri'], sessionsPerWeek: 3, timeSlot: '18:00 - 20:00' },
        mode: 'Offline', branch: 'HCM', status: 'Ongoing',
        students: ['u1', 'u5', 'u6', 'u13', 'u14'], minStudents: 3
    },
    {
        id: 'cl2', code: 'HN-DYN-ADV01-ONL', courseId: 'c2', instructorId: 'u10',
        startDate: '2023-12-01', endDate: '2024-02-01',
        schedule: 'Tue-Thu 19:00-21:00',
        classSchedule: { daysOfWeek: ['Tue', 'Thu'], sessionsPerWeek: 2, timeSlot: '19:00 - 21:00' },
        mode: 'Online', branch: 'HN', status: 'Upcoming',
        students: ['u7', 'u16'], minStudents: 3
    },
    {
        id: 'cl3', code: 'DN-ACAD-BAS01-HYB', courseId: 'c3', instructorId: 'u17',
        startDate: '2023-10-01', endDate: '2023-11-15',
        schedule: 'Sat-Sun 09:00-11:30',
        classSchedule: { daysOfWeek: ['Sat', 'Sun'], sessionsPerWeek: 2, timeSlot: '09:00 - 11:30' },
        mode: 'Hybrid', branch: 'DN', status: 'Completed',
        students: ['u1', 'u9'], minStudents: 3
    },
    {
        id: 'cl4', code: 'HCM-NAV-ADV01-OFF', courseId: 'c4', instructorId: 'u2',
        startDate: '2024-01-15', endDate: '2024-03-15',
        schedule: 'Tue-Thu 18:00-20:00',
        classSchedule: { daysOfWeek: ['Tue', 'Thu'], sessionsPerWeek: 2, timeSlot: '18:00 - 20:00' },
        mode: 'Offline', branch: 'HCM', status: 'WaitingApproval',
        students: ['u5', 'u6', 'u13'], minStudents: 3
    },
];

// =============================================
// LEADS (CRM)
// =============================================
export const leads: Lead[] = [
    { id: 'l1', name: 'Le Van C', email: 'prospective@example.com', phone: '0901234567', courseInterest: 'Revit Architecture', branch: 'HCM', source: 'Facebook', status: 'New', type: 'trial', salesRepId: 'u4', createdAt: '2023-11-10T10:00:00Z', notes: 'Interested in evening classes.' },
    { id: 'l2', name: 'Pham Thi D', email: 'lead2@example.com', phone: '0909876543', courseInterest: 'Dynamo', branch: 'HN', source: 'Website', status: 'Contacted', type: 'trial', salesRepId: 'u4', createdAt: '2023-11-11T14:30:00Z', notes: 'Requested brochure.' },
    { id: 'l3', name: 'Hoang Van E', email: 'lead3@example.com', phone: '0912345678', courseInterest: 'AutoCAD', branch: 'DN', source: 'Referral', status: 'Converted', type: 'direct', salesRepId: 'u4', createdAt: '2023-11-05T09:15:00Z', notes: 'Enrolled in class DN-ACAD-BAS01-HYB' },
    { id: 'l4', name: 'Truong Minh F', email: 'lead4@example.com', phone: '0918765432', courseInterest: 'Revit Architecture', branch: 'HCM', source: 'Facebook', status: 'Interested', type: 'trial', salesRepId: 'u12', createdAt: '2023-11-12T08:00:00Z', notes: 'Attended trial class, very interested.' },
    { id: 'l5', name: 'Nguyen Thi G', email: 'lead5@example.com', phone: '0923456789', courseInterest: 'Navisworks', branch: 'HCM', source: 'Website', status: 'Deposit', type: 'trial', salesRepId: 'u4', createdAt: '2023-11-08T16:45:00Z', notes: 'Paid deposit, waiting for class.' },
    { id: 'l6', name: 'Ly Van H', email: 'lead6@example.com', phone: '0934567890', courseInterest: 'Revit Architecture', branch: 'HN', source: 'Other', status: 'New', type: 'direct', salesRepId: 'u12', createdAt: '2023-11-14T11:00:00Z', notes: 'Walk-in inquiry.' },
    { id: 'l7', name: 'Do Thi K', email: 'lead7@example.com', phone: '0945678901', courseInterest: 'AutoCAD', branch: 'HCM', source: 'Facebook', status: 'Paid', type: 'trial', salesRepId: 'u4', createdAt: '2023-11-06T09:30:00Z', notes: 'Full payment done, waiting for class assignment.' },
    { id: 'l8', name: 'Cao Van L', email: 'lead8@example.com', phone: '0956789012', courseInterest: 'Dynamo', branch: 'DN', source: 'Referral', status: 'Contacted', type: 'trial', salesRepId: 'u12', createdAt: '2023-11-13T13:00:00Z', notes: 'Referred by Hoang Van E.' },
];

// =============================================
// TRIAL CLASSES
// =============================================
export const trialClasses: TrialClass[] = [
    { id: 'tc1', courseId: 'c1', teacherId: 'u2', date: '2023-11-15', time: '18:00 - 19:30', location: 'Room 101, HCM Branch', branch: 'HCM', students: ['l1', 'l4'], status: 'Completed' },
    { id: 'tc2', courseId: 'c2', teacherId: 'u10', date: '2023-11-20', time: '19:00 - 20:30', location: 'Zoom Meeting', branch: 'HN', students: ['l2'], status: 'Scheduled' },
    { id: 'tc3', courseId: 'c3', teacherId: 'u17', date: '2023-11-18', time: '09:00 - 10:30', location: 'Room 201, DN Branch', branch: 'DN', students: ['l8'], status: 'Scheduled' },
    { id: 'tc4', courseId: 'c4', teacherId: 'u2', date: '2023-11-22', time: '18:00 - 19:30', location: 'Room 102, HCM Branch', branch: 'HCM', students: ['l5'], status: 'Completed' },
];

// =============================================
// ENROLLMENTS
// =============================================
export const enrollments: Enrollment[] = [
    { id: 'en1', leadId: 'l1', courseId: 'c1', step: 'consulting', trialClassId: 'tc1', createdAt: '2023-11-15' },
    { id: 'en2', leadId: 'l4', courseId: 'c1', step: 'consulting', trialClassId: 'tc1', createdAt: '2023-11-15' },
    { id: 'en3', leadId: 'l5', courseId: 'c4', step: 'waiting', trialClassId: 'tc4', paidAt: '2023-11-10', createdAt: '2023-11-08' },
    { id: 'en4', leadId: 'l7', courseId: 'c3', step: 'waiting', paidAt: '2023-11-12', createdAt: '2023-11-06' },
    { id: 'en5', leadId: 'l3', studentId: 'u9', courseId: 'c3', step: 'enrolled', paidAt: '2023-11-01', classId: 'cl3', createdAt: '2023-10-01' },
];

// =============================================
// WAITING LIST
// =============================================
export const waitingLists: WaitingList[] = [
    { id: 'wl1', courseId: 'c4', branch: 'HCM', students: ['en3'], suggestedOpen: false, minStudentsToOpen: 3 },
    { id: 'wl2', courseId: 'c3', branch: 'HCM', students: ['en4'], suggestedOpen: false, minStudentsToOpen: 3 },
];

// =============================================
// TICKETS
// =============================================
export const tickets: TicketData[] = [
    {
        id: 'tk1', type: 'class_open', from: 'u4', fromRole: 'Sale',
        subject: 'Yêu cầu mở lớp Navisworks HCM',
        message: 'Hiện tại có 3 học viên đã đóng tiền chờ lớp Navisworks tại HCM. Đề nghị admin duyệt mở lớp.',
        status: 'pending', createdAt: '2023-11-14T10:00:00Z'
    },
    {
        id: 'tk2', type: 'teacher_leave', from: 'u10', fromRole: 'Teacher',
        subject: 'Xin nghỉ dạy ngày 25/11',
        message: 'Em xin phép nghỉ dạy lớp HN-DYN-ADV01-ONL ngày 25/11 vì lý do cá nhân. Đề nghị sắp xếp GV thay.',
        status: 'pending', createdAt: '2023-11-13T15:30:00Z'
    },
    {
        id: 'tk3', type: 'schedule_change', from: 'u2', fromRole: 'Teacher',
        subject: 'Đổi khung giờ lớp HCM-RVT-PRO01',
        message: 'Đề nghị đổi khung giờ lớp HCM-RVT-PRO01-OFF từ 18:00 sang 19:00 bắt đầu từ tuần sau.',
        status: 'approved', createdAt: '2023-11-10T09:00:00Z', respondedAt: '2023-11-10T14:00:00Z',
        response: 'Đã duyệt. Lịch mới sẽ áp dụng từ 20/11.'
    },
    {
        id: 'tk4', type: 'general', from: 'u12', fromRole: 'Sale',
        subject: 'Đề xuất chương trình khuyến mãi cuối năm',
        message: 'Đề nghị admin xem xét giảm 10% cho tất cả khóa học trong tháng 12 để tăng tỷ lệ chuyển đổi.',
        status: 'rejected', createdAt: '2023-11-09T11:00:00Z', respondedAt: '2023-11-11T08:00:00Z',
        response: 'Hiện tại chưa áp dụng khuyến mãi. Sẽ xem xét lại vào Q1/2024.'
    },
];

// =============================================
// ATTENDANCE
// =============================================
export const attendances: Attendance[] = [
    {
        id: 'att1', classId: 'cl1', sessionDate: '2023-11-13', markedBy: 'u2',
        records: [
            { studentId: 'u1', present: true }, { studentId: 'u5', present: true },
            { studentId: 'u6', present: false }, { studentId: 'u13', present: true }, { studentId: 'u14', present: true }
        ]
    },
    {
        id: 'att2', classId: 'cl1', sessionDate: '2023-11-15', markedBy: 'u2',
        records: [
            { studentId: 'u1', present: true }, { studentId: 'u5', present: true },
            { studentId: 'u6', present: true }, { studentId: 'u13', present: false }, { studentId: 'u14', present: true }
        ]
    },
    {
        id: 'att3', classId: 'cl3', sessionDate: '2023-11-11', markedBy: 'u17',
        records: [{ studentId: 'u1', present: true }, { studentId: 'u9', present: true }]
    },
];

// =============================================
// TEACHER WORKLOGS
// =============================================
export const teacherWorklogs: TeacherWorklog[] = [
    { id: 'wl1', teacherId: 'u2', date: '2023-11-13', classId: 'cl1', type: 'regular', hours: 2, description: 'Lớp HCM-RVT-PRO01-OFF buổi 10' },
    { id: 'wl2', teacherId: 'u2', date: '2023-11-15', classId: 'cl1', type: 'regular', hours: 2, description: 'Lớp HCM-RVT-PRO01-OFF buổi 11' },
    { id: 'wl3', teacherId: 'u2', date: '2023-11-15', trialClassId: 'tc1', type: 'trial', hours: 1.5, description: 'Lớp trải nghiệm Revit Architecture' },
    { id: 'wl4', teacherId: 'u2', date: '2023-11-22', trialClassId: 'tc4', type: 'trial', hours: 1.5, description: 'Lớp trải nghiệm Navisworks' },
    { id: 'wl5', teacherId: 'u10', date: '2023-11-14', classId: 'cl2', type: 'regular', hours: 2, description: 'Lớp HN-DYN-ADV01-ONL buổi 3' },
    { id: 'wl6', teacherId: 'u17', date: '2023-11-11', classId: 'cl3', type: 'regular', hours: 2.5, description: 'Lớp DN-ACAD-BAS01-HYB buổi 12' },
    { id: 'wl7', teacherId: 'u17', date: '2023-11-18', trialClassId: 'tc3', type: 'trial', hours: 1.5, description: 'Lớp trải nghiệm AutoCAD' },
];

// =============================================
// ASSIGNMENTS & SUBMISSIONS
// =============================================
export interface Assignment {
    id: string;
    courseId: string;
    title: string;
    description: string;
    dueDate: string;
    totalPoints: number;
}

export interface Submission {
    id: string;
    assignmentId: string;
    studentId: string;
    submittedAt?: string;
    fileUrl?: string;
    grade?: number;
    feedback?: string;
    status: 'Pending' | 'Graded' | 'Late' | 'Missing';
}

export const assignments: Assignment[] = [
    { id: 'a1', courseId: 'c1', title: 'Biệt thự phố 3 tầng', description: 'Dựng hình kiến trúc và kết cấu cho biệt thự phố.', dueDate: '2023-11-20', totalPoints: 10 },
    { id: 'a2', courseId: 'c1', title: 'Triển khai bản vẽ thi công', description: 'Tạo bộ hồ sơ bản vẽ kỹ thuật từ mô hình Revit.', dueDate: '2023-12-05', totalPoints: 10 },
    { id: 'a3', courseId: 'c2', title: 'Script tạo dầm tự động', description: 'Viết script Dynamo để đặt dầm tự động theo lưới trục.', dueDate: '2023-11-25', totalPoints: 10 },
];

export const submissions: Submission[] = [
    { id: 's1', assignmentId: 'a1', studentId: 'u1', submittedAt: '2023-11-19T10:00:00Z', fileUrl: 'project1_u1.rvt', status: 'Pending' },
    { id: 's2', assignmentId: 'a1', studentId: 'u5', submittedAt: '2023-11-18T15:00:00Z', fileUrl: 'project1_u5.rvt', grade: 8.5, feedback: 'Good job, check roof detail.', status: 'Graded' },
    { id: 's3', assignmentId: 'a1', studentId: 'u6', status: 'Missing' },
    { id: 's4', assignmentId: 'a3', studentId: 'u7', submittedAt: '2023-11-24T09:00:00Z', fileUrl: 'script_u7.dyn', status: 'Pending' },
];

// =============================================
// RE-UP SALES
// =============================================
export const reupSales: ReupSale[] = [
    { id: 'rs1', studentId: 'u1', currentCourseId: 'c3', suggestedCourseId: 'c1', status: 'contacted', salesRepId: 'u4', createdAt: '2023-11-12', notes: 'Đã xong AutoCAD, giới thiệu Revit.' },
    { id: 'rs2', studentId: 'u9', currentCourseId: 'c3', suggestedCourseId: 'c2', status: 'suggested', salesRepId: 'u12', createdAt: '2023-11-14', notes: 'AutoCAD xong, đề xuất Dynamo.' },
];

// =============================================
// NAVIGATION
// =============================================
export const navigation = {
    student: [
        { name: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
        { name: 'My Courses', href: '/student/courses', icon: BookOpen },
        { name: 'Schedule', href: '/student/schedule', icon: Calendar },
        { name: 'Assignments', href: '/student/assignments', icon: FileText },
        { name: 'Grades', href: '/student/grades', icon: GraduationCap },
        { name: 'Settings', href: '/student/settings', icon: Settings },
    ],
    teacher: [
        { name: 'Dashboard', href: '/teacher/dashboard', icon: LayoutDashboard },
        { name: 'My Classes', href: '/teacher/classes', icon: Users },
        { name: 'Schedule', href: '/teacher/schedule', icon: Calendar },
        { name: 'Grading', href: '/teacher/grading', icon: CheckCircle2 },
        { name: 'Students', href: '/teacher/students', icon: User },
        { name: 'Worklog', href: '/teacher/worklog', icon: ClipboardList },
        { name: 'Settings', href: '/teacher/settings', icon: Settings },
    ],
    admin: [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Courses', href: '/admin/courses', icon: BookOpen },
        { name: 'Classes', href: '/admin/classes', icon: Building2 },
        { name: 'Teachers', href: '/admin/teachers', icon: User },
        { name: 'Students', href: '/admin/students', icon: GraduationCap },
        { name: 'Branches', href: '/admin/branches', icon: MapPin },
        { name: 'Financials', href: '/admin/finance', icon: CreditCard },
        { name: 'Landing Page', href: '/admin/landing', icon: Globe },
        { name: 'Roles', href: '/admin/roles', icon: Shield },
        { name: 'Tickets', href: '/admin/tickets', icon: Ticket },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
    ],
    crm: [
        { name: 'Dashboard', href: '/crm/dashboard', icon: LayoutDashboard },
        { name: 'Leads', href: '/crm/leads', icon: Users },
        { name: 'Pipeline', href: '/crm/pipeline', icon: LineChart },
        { name: 'Trial Classes', href: '/crm/trial-classes', icon: BookOpen },
        { name: 'Re-up Sale', href: '/crm/reup-sale', icon: RefreshCw },
        { name: 'Reports', href: '/crm/reports', icon: FileText },
        { name: 'Settings', href: '/crm/settings', icon: Settings },
    ],
    rnd: [
        { name: 'Dashboard', href: '/rnd/dashboard', icon: LayoutDashboard },
        { name: 'Curriculum', href: '/rnd/curriculum', icon: BookOpen },
        { name: 'Resources', href: '/rnd/resources', icon: FileText },
        { name: 'Settings', href: '/rnd/settings', icon: Settings },
    ]
};

// =============================================
// HELPERS
// =============================================
export function getUserById(id: string): UserData | undefined {
    return users.find(u => u.id === id);
}

export function getCourseById(id: string): Course | undefined {
    return courses.find(c => c.id === id);
}

export function getClassesByTeacher(teacherId: string): Class[] {
    return classes.filter(c => c.instructorId === teacherId);
}

export function getStudentsByRole(): { students: UserData[]; teachers: UserData[]; admins: UserData[]; sales: UserData[] } {
    return {
        students: users.filter(u => u.role === 'student'),
        teachers: users.filter(u => u.role === 'teacher'),
        admins: users.filter(u => u.role === 'admin'),
        sales: users.filter(u => u.role === 'sale'),
    };
}

export function getActiveCount(role: string): { total: number; active: number; inactive: number } {
    const filtered = users.filter(u => u.role === role);
    return {
        total: filtered.length,
        active: filtered.filter(u => u.status === 'active').length,
        inactive: filtered.filter(u => u.status === 'inactive').length,
    };
}

// =============================================
// LANDING PAGE DATA
// =============================================
export interface Testimonial {
    id: string;
    name: string;
    role: string;
    content: string;
    avatar: string;
    rating: number;
}

export interface Partner {
    id: string;
    name: string;
    logo: string;
}

export interface FAQ {
    id: string;
    question: string;
    answer: string;
}

export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    authorId: string;
    authorName: string;
    date: string;
    thumbnail: string;
    category: string;
    readTime: string;
}

export const testimonials: Testimonial[] = [
    { id: 't1', name: 'Nguyễn Văn A', role: 'Kỹ sư BIM', content: 'Khóa học Revit tại Vinacon rất thực tế, giúp tôi áp dụng ngay vào công việc.', avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random', rating: 5 },
    { id: 't2', name: 'Trần Thị C', role: 'Sinh viên Kiến trúc', content: 'Giảng viên nhiệt tình, hỗ trợ giải đáp thắc mắc ngay cả sau giờ học.', avatar: 'https://ui-avatars.com/api/?name=Tran+Thi+C&background=random', rating: 5 }
];

export const partners: Partner[] = [
    { id: 'p1', name: 'Autodesk', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Autodesk_Logo_2013-2021.svg/2560px-Autodesk_Logo_2013-2021.svg.png' },
    { id: 'p2', name: 'Trimble', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Trimble_logo.svg/2560px-Trimble_logo.svg.png' },
    { id: 'p3', name: 'Bentley Systems', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Bentley_Systems_Logo.svg/2560px-Bentley_Systems_Logo.svg.png' },
    { id: 'p4', name: 'Graphisoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Graphisoft_Logo.svg/2560px-Graphisoft_Logo.svg.png' },
    { id: 'p5', name: 'Unity', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Unity_Technologies_logo.svg' },
    { id: 'p6', name: 'Nvidia', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/NVIDIA_logo.svg' }
];

export const blogPosts: BlogPost[] = [
    {
        id: 'b1',
        title: 'Lộ trình trở thành BIM Manager chuyên nghiệp năm 2024',
        excerpt: 'Khám phá những kỹ năng và chứng chỉ cần thiết để tiến xa trong sự nghiệp quản lý BIM.',
        content: '<h2>1. BIM là gì?</h2><p>BIM không chỉ là phần mềm, đó là quy trình làm việc...</p>',
        authorId: 'u2',
        authorName: 'Trần Thị B',
        date: '10/02/2024',
        thumbnail: 'https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=800&auto=format&fit=crop&q=60',
        category: 'Sự nghiệp',
        readTime: '5 phút'
    },
    {
        id: 'b2',
        title: '5 Plugin Revit không thể thiếu cho kỹ sư kết cấu',
        excerpt: 'Tăng tốc độ làm việc của bạn với những công cụ tự động hóa mạnh mẽ này.',
        content: '<h2>Tự động hóa trong Revit</h2><p>Việc sử dụng plugin giúp tiết kiệm 30% thời gian...</p>',
        authorId: 'u2',
        authorName: 'Trần Thị B',
        date: '08/02/2024',
        thumbnail: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=60',
        category: 'Kỹ thuật',
        readTime: '3 phút'
    }
];

export const faqs: FAQ[] = [
    { id: 'f1', question: 'Tôi có được cấp chứng chỉ sau khóa học không?', answer: 'Có, bạn sẽ được cấp chứng chỉ hoàn thành khóa học từ Vinacon Tech sau khi đạt bài kiểm tra cuối khóa.' },
    { id: 'f2', question: 'Hình thức học như thế nào?', answer: 'Chúng tôi hỗ trợ cả hình thức học Online qua Zoom và Offline tại văn phòng Vinacon.' }
];
