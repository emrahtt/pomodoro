# Codex Pomodor Protokol Kurulumu

1. PowerShell'i açın.
2. Script'i çalıştırın:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\setup_codex_protocol.ps1
```

3. Proje klasörüne girin:

```powershell
cd C:\AI\codex\Pomodor
codex
```

4. Codex'e ilk mesaj:

```text
Bu repoda aktif talimat kaynaklarını özetle.
AGENTS.md ve docs/ai-protocol altındaki dosyaları gördün mü?
Hiçbir dosyayı değiştirme.
```

5. Gerçek görev verirken:

```text
Bu görevi repo AGENTS.md protokolüne göre mümkün olduğunca otonom yürüt.

Görev:
[İstediğiniz kod işini yazın.]

Başarı kriterleri:
- ...

Test:
- npm test
- npm run build
```
