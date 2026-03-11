---
description: '현상태의 변경사항을 모드 Stage로 옮기고 [Backup] yyyyMMddHHmmssSSS 메시지로 commmit함'
allowed-tools:
  [
    'Bash(git add:*)',
    'Bash(git commit:*)',
    'Bash(git pull:*)',
  ]
---

# Claude 명령어: Backup-now

현재 시점으로 백업 시행.

## 사용법

```
/backup-now
```

## 프로세스

1. 스테이지에 올라오지 않은 파일 확인, 스테이징 함
2. commit하며, commit message는 "[Backup] yyyyMMddHHmmssSSS" 임
3. 기존 branch로 pull

## 커밋 포맷

`[Backup] yyyyMMddHHmmssSSS`