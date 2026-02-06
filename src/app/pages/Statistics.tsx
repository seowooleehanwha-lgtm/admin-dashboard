import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Download, TrendingUp, TrendingDown, Minus } from "lucide-react";

// Mock data
const dailyActiveUsersData = [
  { date: "1/29", dau: 11200, mau: 42300 },
  { date: "1/30", dau: 11800, mau: 43100 },
  { date: "1/31", dau: 12100, mau: 43800 },
  { date: "2/1", dau: 11500, mau: 44200 },
  { date: "2/2", dau: 12800, mau: 45100 },
  { date: "2/3", dau: 12200, mau: 45400 },
  { date: "2/4", dau: 12450, mau: 45892 },
];

const eventParticipationData = [
  { event: "봄맞이 10km", participants: 4523, completion: 3098 },
  { event: "100일 연속", participants: 2341, completion: 990 },
  { event: "한강 나이트런", participants: 892, completion: 892 },
  { event: "새해 다짐 5km", participants: 8921, completion: 6530 },
  { event: "LIVE 마라톤", participants: 145, completion: 0 },
];

const verificationTypeData = [
  { name: "사진", value: 1250, color: "#3b82f6" },
  { name: "영상", value: 380, color: "#8b5cf6" },
  { name: "3D 루트", value: 262, color: "#10b981" },
];

const shareConversionData = [
  { platform: "Instagram", shares: 2840, plays: 18240 },
  { platform: "Facebook", shares: 1920, plays: 12100 },
  { platform: "Twitter", shares: 1450, plays: 8920 },
  { platform: "Kakao", shares: 3210, plays: 21450 },
];

const weeklyRunsData = [
  { week: "1주차", runs: 18920, distance: 94600 },
  { week: "2주차", runs: 19240, distance: 96200 },
  { week: "3주차", runs: 20150, distance: 100750 },
  { week: "4주차", runs: 21890, distance: 109450 },
  { week: "5주차", runs: 22450, distance: 112250 },
];

const kpiData = [
  {
    title: "평균 완료율",
    value: "68.5%",
    change: "+2.3%",
    trend: "up",
  },
  {
    title: "재참여율",
    value: "42.8%",
    change: "+5.1%",
    trend: "up",
  },
  {
    title: "공유 전환율",
    value: "15.3%",
    change: "-1.2%",
    trend: "down",
  },
  {
    title: "인증 성공률",
    value: "94.2%",
    change: "0%",
    trend: "neutral",
  },
];

export function Statistics() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">통계 & 리포트</h1>
          <p className="text-sm text-gray-500 mt-1">운영 데이터를 분석하고 리포트를 생성하세요</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="7days">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">최근 7일</SelectItem>
              <SelectItem value="30days">최근 30일</SelectItem>
              <SelectItem value="90days">최근 90일</SelectItem>
              <SelectItem value="custom">사용자 지정</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            CSV 다운로드
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-gray-500">{kpi.title}</p>
                <div className="flex items-end justify-between">
                  <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
                  <div
                    className={`flex items-center gap-1 text-sm ${
                      kpi.trend === "up"
                        ? "text-green-600"
                        : kpi.trend === "down"
                        ? "text-red-600"
                        : "text-gray-500"
                    }`}
                  >
                    {kpi.trend === "up" ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : kpi.trend === "down" ? (
                      <TrendingDown className="h-4 w-4" />
                    ) : (
                      <Minus className="h-4 w-4" />
                    )}
                    <span>{kpi.change}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* DAU/MAU Chart */}
        <Card>
          <CardHeader>
            <CardTitle>일간/월간 활성 사용자 (DAU/MAU)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailyActiveUsersData}>
                <defs>
                  <linearGradient id="colorDau" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorMau" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="dau"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorDau)"
                  name="DAU"
                />
                <Area
                  type="monotone"
                  dataKey="mau"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#colorMau)"
                  name="MAU"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Runs Chart */}
        <Card>
          <CardHeader>
            <CardTitle>주간 러닝 통계</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyRunsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis yAxisId="left" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#6b7280"
                  style={{ fontSize: "12px" }}
                />
                <Tooltip />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="runs"
                  fill="#3b82f6"
                  name="러닝 수"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  yAxisId="right"
                  dataKey="distance"
                  fill="#10b981"
                  name="총 거리 (km)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Event Participation Chart */}
        <Card>
          <CardHeader>
            <CardTitle>이벤트별 참여율</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={eventParticipationData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis
                  dataKey="event"
                  type="category"
                  width={100}
                  stroke="#6b7280"
                  style={{ fontSize: "12px" }}
                />
                <Tooltip />
                <Legend />
                <Bar dataKey="participants" fill="#3b82f6" name="참가자" radius={[0, 8, 8, 0]} />
                <Bar dataKey="completion" fill="#10b981" name="완료자" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Verification Type Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>인증 타입 분포</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={verificationTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {verificationTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              {verificationTypeData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600">
                    {item.name}: {item.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Share Conversion Chart */}
      <Card>
        <CardHeader>
          <CardTitle>플랫폼별 공유 전환율</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={shareConversionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="platform" stroke="#6b7280" style={{ fontSize: "12px" }} />
              <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="shares" fill="#3b82f6" name="공유 수" radius={[8, 8, 0, 0]} />
              <Bar dataKey="plays" fill="#8b5cf6" name="플레이 수" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
