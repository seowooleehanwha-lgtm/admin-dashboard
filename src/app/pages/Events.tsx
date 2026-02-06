import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Plus, Search, Eye, Edit, Trash2, Users, Target, TrendingUp } from "lucide-react";

// Mock data
const events = [
  {
    id: 1,
    title: "봄맞이 10km 챌린지",
    type: "온라인",
    status: "running",
    startDate: "2026-02-01",
    endDate: "2026-02-28",
    participants: 4523,
    completionRate: 68.5,
    verifications: 12847,
  },
  {
    id: 2,
    title: "한강 나이트런",
    type: "오프라인",
    status: "running",
    startDate: "2026-02-10",
    endDate: "2026-02-10",
    participants: 892,
    completionRate: 0,
    verifications: 0,
  },
  {
    id: 3,
    title: "100일 연속 러닝",
    type: "온라인",
    status: "running",
    startDate: "2026-01-01",
    endDate: "2026-04-10",
    participants: 2341,
    completionRate: 42.3,
    verifications: 89234,
  },
  {
    id: 4,
    title: "새해 다짐 5km",
    type: "온라인",
    status: "closed",
    startDate: "2026-01-01",
    endDate: "2026-01-31",
    participants: 8921,
    completionRate: 73.2,
    verifications: 21543,
  },
  {
    id: 5,
    title: "LIVE 마라톤 대회",
    type: "LIVE",
    status: "open",
    startDate: "2026-03-01",
    endDate: "2026-03-01",
    participants: 145,
    completionRate: 0,
    verifications: 0,
  },
];

const statusConfig = {
  draft: { label: "준비중", color: "bg-gray-100 text-gray-600" },
  open: { label: "모집중", color: "bg-blue-100 text-blue-600" },
  running: { label: "진행중", color: "bg-green-100 text-green-600" },
  closed: { label: "종료", color: "bg-gray-100 text-gray-600" },
};

export function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || event.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">이벤트 관리</h1>
          <p className="text-sm text-gray-500 mt-1">러닝 이벤트와 챌린지를 관리하세요</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              이벤트 생성
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>새 이벤트 생성</DialogTitle>
              <DialogDescription>새로운 러닝 이벤트를 생성합니다</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">이벤트 제목</Label>
                <Input id="title" placeholder="이벤트 제목을 입력하세요" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">이벤트 타입</Label>
                  <Select>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="타입 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="online">온라인</SelectItem>
                      <SelectItem value="offline">오프라인</SelectItem>
                      <SelectItem value="live">LIVE</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="limit">참가 인원 제한</Label>
                  <Input id="limit" type="number" placeholder="0 (무제한)" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">시작일</Label>
                  <Input id="startDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">종료일</Label>
                  <Input id="endDate" type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">설명</Label>
                <Textarea
                  id="description"
                  placeholder="이벤트 설명을 입력하세요"
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label>인증 방식</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">사진</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">영상</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">3D 루트</span>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reward">리워드</Label>
                <Input id="reward" placeholder="리워드 내용" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline">취소</Button>
              <Button>생성하기</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="이벤트 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="상태" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체</SelectItem>
                <SelectItem value="draft">준비중</SelectItem>
                <SelectItem value="open">모집중</SelectItem>
                <SelectItem value="running">진행중</SelectItem>
                <SelectItem value="closed">종료</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Events Table */}
      <Card>
        <CardHeader>
          <CardTitle>이벤트 목록 ({filteredEvents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>이벤트명</TableHead>
                  <TableHead>타입</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>기간</TableHead>
                  <TableHead className="text-right">참가자</TableHead>
                  <TableHead className="text-right">완료율</TableHead>
                  <TableHead className="text-right">인증수</TableHead>
                  <TableHead className="text-right">작업</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell className="font-medium">{event.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{event.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={statusConfig[event.status as keyof typeof statusConfig].color}
                      >
                        {statusConfig[event.status as keyof typeof statusConfig].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {event.startDate} ~ {event.endDate}
                    </TableCell>
                    <TableCell className="text-right">{event.participants.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      {event.completionRate > 0 ? `${event.completionRate}%` : "-"}
                    </TableCell>
                    <TableCell className="text-right">{event.verifications.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedEvent(event)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>{selectedEvent?.title}</DialogTitle>
                              <DialogDescription>이벤트 상세 정보</DialogDescription>
                            </DialogHeader>
                            {selectedEvent && (
                              <div className="space-y-6 py-4">
                                {/* Stats Cards */}
                                <div className="grid grid-cols-3 gap-4">
                                  <Card>
                                    <CardContent className="p-4">
                                      <div className="flex items-center gap-3">
                                        <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                                          <Users className="h-5 w-5" />
                                        </div>
                                        <div>
                                          <p className="text-sm text-gray-500">참가자</p>
                                          <p className="text-xl font-bold">
                                            {selectedEvent.participants.toLocaleString()}
                                          </p>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                  <Card>
                                    <CardContent className="p-4">
                                      <div className="flex items-center gap-3">
                                        <div className="bg-green-50 text-green-600 p-2 rounded-lg">
                                          <Target className="h-5 w-5" />
                                        </div>
                                        <div>
                                          <p className="text-sm text-gray-500">완료율</p>
                                          <p className="text-xl font-bold">
                                            {selectedEvent.completionRate}%
                                          </p>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                  <Card>
                                    <CardContent className="p-4">
                                      <div className="flex items-center gap-3">
                                        <div className="bg-purple-50 text-purple-600 p-2 rounded-lg">
                                          <TrendingUp className="h-5 w-5" />
                                        </div>
                                        <div>
                                          <p className="text-sm text-gray-500">인증수</p>
                                          <p className="text-xl font-bold">
                                            {selectedEvent.verifications.toLocaleString()}
                                          </p>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                </div>

                                {/* Event Info */}
                                <div className="space-y-3">
                                  <div className="flex justify-between py-2 border-b">
                                    <span className="text-sm text-gray-500">타입</span>
                                    <span className="text-sm font-medium">{selectedEvent.type}</span>
                                  </div>
                                  <div className="flex justify-between py-2 border-b">
                                    <span className="text-sm text-gray-500">상태</span>
                                    <Badge
                                      className={
                                        statusConfig[selectedEvent.status as keyof typeof statusConfig]
                                          .color
                                      }
                                    >
                                      {statusConfig[selectedEvent.status as keyof typeof statusConfig].label}
                                    </Badge>
                                  </div>
                                  <div className="flex justify-between py-2 border-b">
                                    <span className="text-sm text-gray-500">기간</span>
                                    <span className="text-sm font-medium">
                                      {selectedEvent.startDate} ~ {selectedEvent.endDate}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
