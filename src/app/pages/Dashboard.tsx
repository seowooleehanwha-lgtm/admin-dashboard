import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  Activity,
  Calendar,
  Image,
  TrendingUp,
  AlertCircle,
  Server,
  CheckCircle,
} from "lucide-react";
import { Badge } from "../components/ui/badge";

// Mock data
const stats = [
  {
    title: "DAU / MAU",
    value: "12,450 / 45,892",
    change: "+12.5%",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "오늘 러닝 수",
    value: "3,247",
    change: "+8.3%",
    icon: Activity,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "진행 중 챌린지",
    value: "28",
    change: "+3",
    icon: Calendar,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "인증 업로드 수",
    value: "1,892",
    change: "+15.2%",
    icon: Image,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    title: "LIVE 접속자",
    value: "847",
    change: "실시간",
    icon: TrendingUp,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    title: "신고 건수",
    value: "12",
    change: "-2",
    icon: AlertCircle,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
  {
    title: "서버 상태",
    value: "정상",
    change: "99.9%",
    icon: Server,
    color: "text-teal-600",
    bgColor: "bg-teal-50",
  },
  {
    title: "인증 성공률",
    value: "94.2%",
    change: "+1.1%",
    icon: CheckCircle,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
];

const dailyRunsData = [
  { date: "1/29", runs: 2800 },
  { date: "1/30", runs: 2950 },
  { date: "1/31", runs: 3100 },
  { date: "2/1", runs: 2890 },
  { date: "2/2", runs: 3200 },
  { date: "2/3", runs: 3050 },
  { date: "2/4", runs: 3247 },
];

const participationData = [
  { time: "00:00", users: 120 },
  { time: "03:00", users: 80 },
  { time: "06:00", users: 450 },
  { time: "09:00", users: 680 },
  { time: "12:00", users: 550 },
  { time: "15:00", users: 420 },
  { time: "18:00", users: 890 },
  { time: "21:00", users: 720 },
];

const verificationData = [
  { type: "사진", count: 1250 },
  { type: "영상", count: 380 },
  { type: "3D 루트", count: 262 },
];

const recentActivities = [
  { user: "user_8374", action: "10km 챌린지 완료", time: "2분 전", status: "success" },
  { user: "user_2947", action: "인증 사진 업로드", time: "5분 전", status: "success" },
  { user: "user_5621", action: "신고 접수", time: "8분 전", status: "warning" },
  { user: "user_1038", action: "이벤트 참가", time: "12분 전", status: "success" },
  { user: "user_7492", action: "인증 실패", time: "15분 전", status: "error" },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
        <p className="text-sm text-gray-500 mt-1">실시간 운영 현황을 확인하세요</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Runs Chart */}
        <Card>
          <CardHeader>
            <CardTitle>일일 러닝 수</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={dailyRunsData}>
                <defs>
                  <linearGradient id="colorRuns" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="runs"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorRuns)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Participation Chart */}
        <Card>
          <CardHeader>
            <CardTitle>실시간 참여자 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={participationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Verification Types Chart */}
        <Card>
          <CardHeader>
            <CardTitle>인증 타입별 분포</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={verificationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="type" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {activity.user}
                    </p>
                    <p className="text-sm text-gray-500 truncate">{activity.action}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge
                      variant={
                        activity.status === "success"
                          ? "default"
                          : activity.status === "warning"
                          ? "outline"
                          : "destructive"
                      }
                      className="text-xs"
                    >
                      {activity.status === "success"
                        ? "완료"
                        : activity.status === "warning"
                        ? "대기"
                        : "실패"}
                    </Badge>
                    <span className="text-xs text-gray-400">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
