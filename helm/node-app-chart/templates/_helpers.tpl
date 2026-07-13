{{- define "node-app-chart.name" -}}
node-app
{{- end }}


{{- define "node-app-chart.fullname" -}}
{{ .Release.Name }}
{{- end }}