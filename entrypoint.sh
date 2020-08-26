#!/usr/bin/env bash
set -e

export ENV LANG=en_US.UTF-8
export ENV LANGUAGE=en_US.UTF-8
export ENV LC_ALL=en_US.UTF-8

cd /developers

apt-get update && apt-get install -y nodejs npm

npm install

exec "$@"
