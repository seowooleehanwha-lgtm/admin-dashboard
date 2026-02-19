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
import { Plus, Search, Eye, Edit, Trash2, Users, Target, TrendingUp, Upload, Download, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import * as XLSX from "xlsx";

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

// 타입 매핑
const typeMapping: Record<string, string> = {
  "온라인": "온라인",
  "오프라인": "오프라인",
  "LIVE": "LIVE",
  "online": "온라인",
  "offline": "오프라인",
  "live": "LIVE",
};

// 상태 매핑
const statusMapping: Record<string, string> = {
  "준비중": "draft",
  "모집중": "open",
  "진행중": "running",
  "종료": "closed",
  "draft": "draft",
  "open": "open",
  "running": "running",
  "closed": "closed",
};

export function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [eventsList, setEventsList] = useState(events);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");

  const filteredEvents = eventsList.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || event.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // 엑셀 템플릿 다운로드
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        "이벤트명": "봄맞이 10km 챌린지",
        "타입": "온라인",
        "상태": "진행중",
        "시작일": "2026-02-01",
        "종료일": "2026-02-28",
        "참가자": 4523,
        "완료율": 68.5,
        "인증수": 12847,
      },
      {
        "이벤트명": "한강 나이트런",
        "타입": "오프라인",
        "상태": "모집중",
        "시작일": "2026-03-01",
        "종료일": "2026-03-01",
        "참가자": 0,
        "완료율": 0,
        "인증수": 0,
      },
    ];

    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "이벤트");
    XLSX.writeFile(wb, "이벤트_업로드_템플릿.xlsx");
    toast.success("템플릿 파일이 다운로드되었습니다");
  };

  // 엑셀 파일 업로드 처리
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // 데이터 검증 및 변환
        const newEvents = jsonData.map((row: any, index: number) => {
          // 필수 필드 검증
          if (!row["이벤트명"]) {
            throw new Error(`${index + 2}행: 이벤트명이 필요합니다`);
          }

          // 타입 변환
          const rawType = String(row["타입"] || "온라인").trim();
          const type = typeMapping[rawType] || "온라인";

          // 상태 변환
          const rawStatus = String(row["상태"] || "준비중").trim();
          const status = statusMapping[rawStatus] || "draft";

          return {
            id: eventsList.length + index + 1,
            title: String(row["이벤트명"]).trim(),
            type,
            status,
            startDate: row["시작일"] ? String(row["시작일"]).trim() : "2026-01-01",
            endDate: row["종료일"] ? String(row["종료일"]).trim() : "2026-12-31",
            participants: Number(row["참가자"]) || 0,
            completionRate: Number(row["완료율"]) || 0,
            verifications: Number(row["인증수"]) || 0,
          };
        });

        // 이벤트 목록에 추가
        setEventsList([...eventsList, ...newEvents]);
        toast.success(`${newEvents.length}개의 이벤트가 추가되었습니다`);
        setIsUploadDialogOpen(false);
        setUploadedFileName("");

        // 파일 입력 초기화
        e.target.value = "";
      } catch (error: any) {
        console.error("Excel upload error:", error);
        toast.error(error.message || "엑셀 파일 업로드 중 오류가 발생했습니다");
      }
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">이벤트 관리</h1>
          <p className="text-sm text-gray-500 mt-1">러닝 이벤트와 챌린지를 관리하세요</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1 sm:flex-initial">
                <Upload className="h-4 w-4 mr-2" />
                엑셀 업로드
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>이벤트 엑셀 업로드</DialogTitle>
                <DialogDescription>엑셀 파일로 여러 이벤트를 한 번에 추가할 수 있습니다</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex gap-2">
                    <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-900">
                      <p className="font-medium mb-2">업로드 형식 안내</p>
                      <ul className="space-y-1 text-xs">
                        <li>• 이벤트명, 타입, 상태, 시작일, 종료일, 참가자, 완료율, 인증수 컬럼 필요</li>
                        <li>• 타입: 온라인, 오프라인, LIVE</li>
                        <li>• 상태: 준비중, 모집중, 진행중, 종료</li>
                        <li>• 날짜 형식: YYYY-MM-DD</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>엑셀 파일 선택</Label>
                  <div className="flex gap-2">
                    <Input
                      type="file"
                      accept=".xlsx,.xls"
                      onChange={handleFileUpload}
                      className="flex-1"
                    />
                  </div>
                  {uploadedFileName && (
                    <p className="text-sm text-gray-500">선택된 파일: {uploadedFileName}</p>
                  )}
                </div>

                <div className="pt-4 border-t">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleDownloadTemplate}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    템플릿 다운로드
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="flex-1 sm:flex-initial">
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