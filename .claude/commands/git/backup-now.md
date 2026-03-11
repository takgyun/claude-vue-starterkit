---
description: '현상태의 변경사항을 모드 Stage로 옮기고 [Backup] yyyyMMddHHmmssSSS 메시지로 commmit하고 push 함'
allowed-tools:
  [
    'Bash(git add:*)',
    'Bash(git commit:*)',
    'Bash(git pull:*)',
    'Bash(git push:*)',
  ]
---

# Claude 명령어: Backup-now

현재 시점으로 백업 시행.

## 사용법

```
/backup-now
```

## 프로세스

1. 스테이지에 올라오지 않은 파일 확인
2. add . 실행하여 모두 스테이지에 올림
2. commit 실행, commit message는 "[Backup] yyyyMMddHHmmssSSS"
3. push 실행

## 커밋 포맷

`[Backup] yyyyMMddHHmmssSSS`