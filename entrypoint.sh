#!/usr/bin/env bash
set -e

export ENV LANG=en_US.UTF-8
export ENV LANGUAGE=en_US.UTF-8
export ENV LC_ALL=en_US.UTF-8

mkdir /root/.ssh/
cp /tmp/.ssh/* /root/.ssh/
chown root /root/.ssh/*

cd /developers

apt-get update && apt-get install -y nodejs npm

npm install

exec "$@"
