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
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Search, Image, Video, Map, Check, X, AlertCircle } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

// Mock data
const verifications = [
  {
    id: 1,
    userId: "user_8374",
    eventName: "봄맞이 10km 챌린지",
    type: "photo",
    status: "pending",
    uploadTime: "2026-02-04 14:23",
    thumbnail: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=200&h=200&fit=crop",
  },
  {
    id: 2,
    userId: "user_2947",
    eventName: "100일 연속 러닝",
    type: "video",
    status: "pending",
    uploadTime: "2026-02-04 14:15",
    thumbnail: "https://images.unsplash.com/photo-1486218119243-13883505764c?w=200&h=200&fit=crop",
  },
  {
    id: 3,
    userId: "user_5621",
    eventName: "봄맞이 10km 챌린지",
    type: "route3d",
    status: "pending",
    uploadTime: "2026-02-04 14:08",
    thumbnail: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=200&h=200&fit=crop",
  },
  {
    id: 4,
    userId: "user_1038",
    eventName: "한강 나이트런",
    type: "photo",
    status: "approved",
    uploadTime: "2026-02-04 13:52",
    thumbnail: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=200&h=200&fit=crop",
  },
  {
    id: 5,
    userId: "user_7492",
    eventName: "봄맞이 10km 챌린지",
    type: "photo",
    status: "rejected",
    uploadTime: "2026-02-04 13:41",
    thumbnail: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=200&h=200&fit=crop",
    rejectReason: "메타데이터 불일치",
  },
  {
    id: 6,
    userId: "user_3284",
    eventName: "100일 연속 러닝",
    type: "video",
    status: "approved",
    uploadTime: "2026-02-04 13:28",
    thumbnail: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=200&h=200&fit=crop",
  },
  {
    id: 7,
    userId: "user_9102",
    eventName: "봄맞이 10km 챌린지",
    type: "route3d",
    status: "pending",
    uploadTime: "2026-02-04 13:14",
    thumbnail: "https://images.unsplash.com/photo-1502904550040-7534597429ae?w=200&h=200&fit=crop",
  },
  {
    id: 8,
    userId: "user_4567",
    eventName: "한강 나이트런",
    type: "photo",
    status: "flagged",
    uploadTime: "2026-02-04 12:59",
    thumbnail: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=200&h=200&fit=crop",
  },
];

const statusConfig = {
  pending: { label: "검수 대기", color: "bg-yellow-100 text-yellow-700" },
  approved: { label: "승인", color: "bg-green-100 text-green-700" },
  rejected: { label: "반려", color: "bg-red-100 text-red-700" },
  flagged: { label: "신고됨", color: "bg-orange-100 text-orange-700" },
};

const typeConfig = {
  photo: { label: "사진", icon: Image, color: "text-blue-600" },
  video: { label: "영상", icon: Video, color: "text-purple-600" },
  route3d: { label: "3D 루트", icon: Map, color: "text-green-600" },
};

export function Verifications() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [selectedVerification, setSelectedVerification] = useState<typeof verifications[0] | null>(
    null
  );
  const [rejectReason, setRejectReason] = useState("");

  const filteredVerifications = verifications.filter((item) => {
    const matchesSearch =
      item.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.eventName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    const matchesType = filterType === "all" || item.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const pendingCount = verifications.filter((v) => v.status === "pending").length;
  const flaggedCount = verifications.filter((v) => v.status === "flagged").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">인증 콘텐츠 관리</h1>
          <p className="text-sm text-gray-500 mt-1">사용자 인증 콘텐츠를 검수하세요</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                <Image className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">전체 인증</p>
                <p className="text-2xl font-bold">{verifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-50 text-yellow-600 p-3 rounded-lg">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">검수 대기</p>
                <p className="text-2xl font-bold">{pendingCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-50 text-green-600 p-3 rounded-lg">
                <Check className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">승인</p>
                <p className="text-2xl font-bold">
                  {verifications.filter((v) => v.status === "approved").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 text-orange-600 p-3 rounded-lg">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">신고됨</p>
                <p className="text-2xl font-bold">{flaggedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="사용자 ID 또는 이벤트명 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="타입" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체 타입</SelectItem>
                <SelectItem value="photo">사진</SelectItem>
                <SelectItem value="video">영상</SelectItem>
                <SelectItem value="route3d">3D 루트</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="상태" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체 상태</SelectItem>
                <SelectItem value="pending">검수 대기</SelectItem>
                <SelectItem value="approved">승인</SelectItem>
                <SelectItem value="rejected">반려</SelectItem>
                <SelectItem value="flagged">신고됨</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Verifications Grid/Table */}
      <Card>
        <CardHeader>
          <CardTitle>인증 목록 ({filteredVerifications.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Mobile Grid View */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4">
            {filteredVerifications.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <ImageWithFallback
                      src={item.thumbnail}
                      alt={item.eventName}
                      className="w-20 h-20 rounded-lg object-cover cursor-pointer"
                      onClick={() => setSelectedVerification(item)}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.userId}</p>
                      <p className="text-xs text-gray-500 truncate">{item.eventName}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {typeConfig[item.type as keyof typeof typeConfig].label}
                        </Badge>
                        <Badge className={`text-xs ${statusConfig[item.status as keyof typeof statusConfig].color}`}>
                          {statusConfig[item.status as keyof typeof statusConfig].label}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{item.uploadTime}</p>
                    </div>
                  </div>
                  {item.status === "pending" && (
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" className="flex-1">
                        <Check className="h-3 w-3 mr-1" />
                        승인
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <X className="h-3 w-3 mr-1" />
                        반려
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>썸네일</TableHead>
                  <TableHead>사용자 ID</TableHead>
                  <TableHead>이벤트명</TableHead>
                  <TableHead>타입</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>업로드 시간</TableHead>
                  <TableHead className="text-right">작업</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVerifications.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <ImageWithFallback
                        src={item.thumbnail}
                        alt={item.eventName}
                        className="w-12 h-12 rounded object-cover cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedVerification(item)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{item.userId}</TableCell>
                    <TableCell>{item.eventName}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {(() => {
                          const TypeIcon = typeConfig[item.type as keyof typeof typeConfig].icon;
                          return (
                            <TypeIcon
                              className={`h-4 w-4 ${typeConfig[item.type as keyof typeof typeConfig].color}`}
                            />
                          );
                        })()}
                        <span className="text-sm">
                          {typeConfig[item.type as keyof typeof typeConfig].label}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusConfig[item.status as keyof typeof statusConfig].color}>
                        {statusConfig[item.status as keyof typeof statusConfig].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">{item.uploadTime}</TableCell>
                    <TableCell className="text-right">
                      {item.status === "pending" && (
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Verification Detail Dialog */}
      <Dialog open={selectedVerification !== null} onOpenChange={(open) => !open && setSelectedVerification(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>인증 상세</DialogTitle>
            <DialogDescription>
              {selectedVerification?.userId} - {selectedVerification?.eventName}
            </DialogDescription>
          </DialogHeader>
          {selectedVerification && (
            <div className="space-y-4 py-4">
              <div className="flex justify-center">
                <ImageWithFallback
                  src={selectedVerification.thumbnail}
                  alt={selectedVerification.eventName}
                  className="max-w-full max-h-96 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">사용자 ID</p>
                  <p className="font-medium">{selectedVerification.userId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">이벤트</p>
                  <p className="font-medium">{selectedVerification.eventName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">타입</p>
                  <Badge variant="outline">
                    {typeConfig[selectedVerification.type as keyof typeof typeConfig].label}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500">상태</p>
                  <Badge
                    className={
                      statusConfig[selectedVerification.status as keyof typeof statusConfig].color
                    }
                  >
                    {statusConfig[selectedVerification.status as keyof typeof statusConfig].label}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500">업로드 시간</p>
                  <p className="font-medium">{selectedVerification.uploadTime}</p>
                </div>
                {selectedVerification.rejectReason && (
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500">반려 사유</p>
                    <p className="font-medium text-red-600">
                      {selectedVerification.rejectReason}
                    </p>
                  </div>
                )}
              </div>
              {selectedVerification.status === "pending" && (
                <div className="space-y-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="rejectReason">반려 사유 (선택)</Label>
                    <Textarea
                      id="rejectReason"
                      placeholder="반려 사유를 입력하세요"
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1">
                      <Check className="h-4 w-4 mr-2" />
                      승인
                    </Button>
                    <Button variant="destructive" className="flex-1">
                      <X className="h-4 w-4 mr-2" />
                      반려
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}