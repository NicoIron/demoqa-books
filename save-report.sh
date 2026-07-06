#!/bin/bash
mkdir -p reports/history
cp -r reports/html-report "reports/history/run-$(date +%Y%m%d-%H%M%S)"
echo "Reporte guardado en reports/history/"