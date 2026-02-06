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
import { Search, Eye, Ban, CheckCircle, XCircle, Calendar, Image as ImageIcon } from "lucide-react";

// Mock data
const users = [
  {
    id: 1,
    userId: "user_8374",
    name: "김러너",
    email: "runner1@example.com",
    joinDate: "2025-12-15",
    status: "active",
    eventsJoined: 12,
    verifications: 87,
    sanctions: 0,
    lastActive: "2026-02-04 14:23",
  },
  {
    id: 2,
    userId: "user_2947",
    name: "이달리기",
    email: "runner2@example.com",
    joinDate: "2026-01-03",
    status: "active",
    eventsJoined: 5,
    verifications: 34,
    sanctions: 0,
    lastActive: "2026-02-04 14:15",
  },
  {
    id: 3,
    userId: "user_5621",
    name: "박조깅",
    email: "runner3@example.com",
    joinDate: "2025-11-20",
    status: "restricted",
    eventsJoined: 8,
    verifications: 23,
    sanctions: 1,
    lastActive: "2026-02-03 18:42",
  },
  {
    id: 4,
    userId: "user_1038",
    name: "최마라톤",
    email: "runner4@example.com",
    joinDate: "2025-10-05",
    status: "active",
    eventsJoined: 24,
    verifications: 182,
    sanctions: 0,
    lastActive: "2026-02-04 13:52",
  },
  {
    id: 5,
    userId: "user_7492",
    name: "정스프린트",
    email: "runner5@example.com",
    joinDate: "2026-01-28",
    status: "suspended",
    eventsJoined: 3,
    verifications: 9,
    sanctions: 2,
    lastActive: "2026-02-02 09:15",
  },
];

const statusConfig = {
  active: { label: "활성", color: "bg-green-100 text-green-700" },
  restricted: { label: "제한", color: "bg-yellow-100 text-yellow-700" },
  suspended: { label: "정지", color: "bg-red-100 text-red-700" },
};

const mockEventHistory = [
  { eventName: "봄맞이 10km 챌린지", joinDate: "2026-02-01", status: "참여중", completion: 65 },
  { eventName: "100일 연속 러닝", joinDate: "2026-01-15", status: "완료", completion: 100 },
  { eventName: "한강 나이트런", joinDate: "2026-01-10", status: "완료", completion: 100 },
];

const mockVerificationHistory = [
  { type: "사진", eventName: "봄맞이 10km 챌린지", date: "2026-02-04", status: "승인" },
  { type: "영상", eventName: "100일 연속 러닝", date: "2026-02-03", status: "승인" },
  { type: "사진", eventName: "한강 나이트런", date: "2026-02-02", status: "반려" },
];

const mockSanctions = [
  { date: "2026-01-15", reason: "부정 인증", type: "제한", duration: "7일" },
];

export function Users() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedUser, setSelectedUser] = useState<typeof users[0] | null>(null);
  const [sanctionReason, setSanctionReason] = useState("");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">사용자 관리</h1>
        <p className="text-sm text-gray-500 mt-1">사용자 정보를 조회하고 관리하세요</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">전체 사용자</p>
                <p className="text-2xl font-bold">{users.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-50 text-green-600 p-3 rounded-lg">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">활성 사용자</p>
                <p className="text-2xl font-bold">
                  {users.filter((u) => u.status === "active").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-50 text-yellow-600 p-3 rounded-lg">
                <Ban className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">제한 사용자</p>
                <p className="text-2xl font-bold">
                  {users.filter((u) => u.status === "restricted").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-50 text-red-600 p-3 rounded-lg">
                <XCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">정지 사용자</p>
                <p className="text-2xl font-bold">
                  {users.filter((u) => u.status === "suspended").length}
                </p>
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
                placeholder="사용자 검색 (ID, 이름, 이메일)..."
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
                <SelectItem value="all">전체 상태</SelectItem>
                <SelectItem value="active">활성</SelectItem>
                <SelectItem value="restricted">제한</SelectItem>
                <SelectItem value="suspended">정지</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>사용자 목록 ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>사용자 ID</TableHead>
                  <TableHead>이름</TableHead>
                  <TableHead>이메일</TableHead>
                  <TableHead>가입일</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead className="text-right">참여 이벤트</TableHead>
                  <TableHead className="text-right">인증 수</TableHead>
                  <TableHead className="text-right">제재</TableHead>
                  <TableHead className="text-right">작업</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.userId}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell className="text-sm text-gray-500">{user.email}</TableCell>
                    <TableCell className="text-sm text-gray-500">{user.joinDate}</TableCell>
                    <TableCell>
                      <Badge className={statusConfig[user.status as keyof typeof statusConfig].color}>
                        {statusConfig[user.status as keyof typeof statusConfig].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{user.eventsJoined}</TableCell>
                    <TableCell className="text-right">{user.verifications}</TableCell>
                    <TableCell className="text-right">
                      {user.sanctions > 0 ? (
                        <Badge variant="destructive">{user.sanctions}</Badge>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSelectedUser(user)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{selectedUser?.name} ({selectedUser?.userId})</DialogTitle>
                            <DialogDescription>사용자 상세 정보</DialogDescription>
                          </DialogHeader>
                          {selectedUser && (
                            <div className="space-y-6 py-4">
                              {/* User Info */}
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-gray-500">이메일</p>
                                  <p className="font-medium">{selectedUser.email}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">가입일</p>
                                  <p className="font-medium">{selectedUser.joinDate}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">상태</p>
                                  <Badge className={statusConfig[selectedUser.status as keyof typeof statusConfig].color}>
                                    {statusConfig[selectedUser.status as keyof typeof statusConfig].label}
                                  </Badge>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">마지막 활동</p>
                                  <p className="font-medium">{selectedUser.lastActive}</p>
                                </div>
                              </div>

                              {/* Stats */}
                              <div className="grid grid-cols-3 gap-4">
                                <Card>
                                  <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                      <Calendar className="h-5 w-5 text-blue-600" />
                                      <div>
                                        <p className="text-sm text-gray-500">참여 이벤트</p>
                                        <p className="text-xl font-bold">{selectedUser.eventsJoined}</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                      <ImageIcon className="h-5 w-5 text-green-600" />
                                      <div>
                                        <p className="text-sm text-gray-500">인증 수</p>
                                        <p className="text-xl font-bold">{selectedUser.verifications}</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                      <Ban className="h-5 w-5 text-red-600" />
                                      <div>
                                        <p className="text-sm text-gray-500">제재 횟수</p>
                                        <p className="text-xl font-bold">{selectedUser.sanctions}</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Event History */}
                              <div>
                                <h3 className="font-semibold mb-3">이벤트 참여 이력</h3>
                                <div className="border rounded-lg overflow-hidden">
                                  <Table>
                                    <TableHeader>
                                      <TableRow>
                                        <TableHead>이벤트명</TableHead>
                                        <TableHead>참가일</TableHead>
                                        <TableHead>상태</TableHead>
                                        <TableHead className="text-right">진행률</TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {mockEventHistory.map((event, index) => (
                                        <TableRow key={index}>
                                          <TableCell className="font-medium">{event.eventName}</TableCell>
                                          <TableCell className="text-sm text-gray-500">{event.joinDate}</TableCell>
                                          <TableCell>
                                            <Badge variant={event.status === "완료" ? "default" : "outline"}>
                                              {event.status}
                                            </Badge>
                                          </TableCell>
                                          <TableCell className="text-right">{event.completion}%</TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                </div>
                              </div>

                              {/* Verification History */}
                              <div>
                                <h3 className="font-semibold mb-3">인증 기록</h3>
                                <div className="border rounded-lg overflow-hidden">
                                  <Table>
                                    <TableHeader>
                                      <TableRow>
                                        <TableHead>타입</TableHead>
                                        <TableHead>이벤트</TableHead>
                                        <TableHead>날짜</TableHead>
                                        <TableHead>상태</TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {mockVerificationHistory.map((verification, index) => (
                                        <TableRow key={index}>
                                          <TableCell>
                                            <Badge variant="outline">{verification.type}</Badge>
                                          </TableCell>
                                          <TableCell className="text-sm">{verification.eventName}</TableCell>
                                          <TableCell className="text-sm text-gray-500">{verification.date}</TableCell>
                                          <TableCell>
                                            <Badge
                                              className={
                                                verification.status === "승인"
                                                  ? "bg-green-100 text-green-700"
                                                  : "bg-red-100 text-red-700"
                                              }
                                            >
                                              {verification.status}
                                            </Badge>
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                </div>
                              </div>

                              {/* Sanctions */}
                              {selectedUser.sanctions > 0 && (
                                <div>
                                  <h3 className="font-semibold mb-3">제재 이력</h3>
                                  <div className="border rounded-lg overflow-hidden">
                                    <Table>
                                      <TableHeader>
                                        <TableRow>
                                          <TableHead>날짜</TableHead>
                                          <TableHead>사유</TableHead>
                                          <TableHead>유형</TableHead>
                                          <TableHead>기간</TableHead>
                                        </TableRow>
                                      </TableHeader>
                                      <TableBody>
                                        {mockSanctions.map((sanction, index) => (
                                          <TableRow key={index}>
                                            <TableCell className="text-sm text-gray-500">{sanction.date}</TableCell>
                                            <TableCell>{sanction.reason}</TableCell>
                                            <TableCell>
                                              <Badge variant="destructive">{sanction.type}</Badge>
                                            </TableCell>
                                            <TableCell>{sanction.duration}</TableCell>
                                          </TableRow>
                                        ))}
                                      </TableBody>
                                    </Table>
                                  </div>
                                </div>
                              )}

                              {/* Actions */}
                              <div className="border-t pt-4">
                                <h3 className="font-semibold mb-3">제재 관리</h3>
                                <div className="space-y-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="sanctionReason">제재 사유</Label>
                                    <Textarea
                                      id="sanctionReason"
                                      placeholder="제재 사유를 입력하세요"
                                      value={sanctionReason}
                                      onChange={(e) => setSanctionReason(e.target.value)}
                                      rows={3}
                                    />
                                  </div>
                                  <div className="flex gap-2">
                                    <Button variant="outline" className="flex-1">
                                      인증 무효
                                    </Button>
                                    <Button variant="outline" className="flex-1">
                                      이벤트 제외
                                    </Button>
                                    <Button variant="destructive" className="flex-1">
                                      계정 제한
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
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
