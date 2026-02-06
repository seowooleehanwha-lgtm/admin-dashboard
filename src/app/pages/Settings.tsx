import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Separator } from "../components/ui/separator";
import { Bell, Shield, Database, Zap } from "lucide-react";

export function Settings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">설정</h1>
        <p className="text-sm text-gray-500 mt-1">시스템 설정 및 알림을 관리하세요</p>
      </div>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            알림 설정
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>인증 실패 급증 알림</Label>
              <p className="text-sm text-gray-500">인증 실패율이 급증할 때 알림을 받습니다</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>서버 부하 알림</Label>
              <p className="text-sm text-gray-500">서버 부하가 높을 때 알림을 받습니다</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>신고 폭증 알림</Label>
              <p className="text-sm text-gray-500">신고가 급증할 때 알림을 받습니다</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="space-y-3">
            <Label htmlFor="slackWebhook">Slack Webhook URL</Label>
            <Input
              id="slackWebhook"
              type="url"
              placeholder="https://hooks.slack.com/services/..."
            />
            <p className="text-sm text-gray-500">알림을 받을 Slack Webhook URL을 입력하세요</p>
          </div>
          <div className="flex justify-end">
            <Button>저장</Button>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            보안 설정
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>CI 기반 중복 계정 탐지</Label>
              <p className="text-sm text-gray-500">중복 계정을 자동으로 탐지합니다</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>자동 필터링 (중복 이미지)</Label>
              <p className="text-sm text-gray-500">중복된 이미지를 자동으로 필터링합니다</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>자동 필터링 (과거 사진)</Label>
              <p className="text-sm text-gray-500">메타데이터 기반으로 과거 사진을 필터링합니다</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            시스템 설정
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="cacheSize">캐시 크기 제한 (MB)</Label>
            <Input id="cacheSize" type="number" defaultValue="1024" />
            <p className="text-sm text-gray-500">3D 루트 영상 캐시 크기 제한</p>
          </div>
          <Separator />
          <div className="space-y-3">
            <Label htmlFor="storageAlert">스토리지 알림 임계값 (%)</Label>
            <Input id="storageAlert" type="number" defaultValue="80" />
            <p className="text-sm text-gray-500">스토리지 사용량이 이 값을 초과하면 알림을 받습니다</p>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>자동 백업</Label>
              <p className="text-sm text-gray-500">매일 자동으로 데이터를 백업합니다</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex justify-end">
            <Button>저장</Button>
          </div>
        </CardContent>
      </Card>

      {/* Performance Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            성능 모니터링
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">평균 API Latency</p>
              <p className="text-2xl font-bold">124ms</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">업로드 큐</p>
              <p className="text-2xl font-bold">47</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">스토리지 사용량</p>
              <p className="text-2xl font-bold">68%</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">3D 영상 생성 성공률</p>
              <p className="text-2xl font-bold">96.4%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
