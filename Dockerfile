FROM ubuntu:xenial

# Avoid user interaction with tzdata
ARG DEBIAN_FRONTEND=noninteractive

# Install system packages
RUN apt-get update && apt-get install -y \
    software-properties-common curl
RUN add-apt-repository ppa:jblgf0/python
RUN curl -sL https://deb.nodesource.com/setup_10.x | bash -
RUN apt-get update && apt-get install -y \
    build-essential git-all ruby-full zlib1g-dev nodejs python3.6 python3-pip locales pandoc
RUN ln -sf /usr/bin/python3.6 /usr/bin/python3

# Uncomment en_US.UTF-8 for locale generation
RUN sed -i 's/^# *\(en_US.UTF-8\)/\1/' /etc/locale.gen

# Generate needed locales
RUN locale-gen

# Set locales
ENV LANG=en_US.UTF-8
ENV LANGUAGE=en_US.UTF-8
ENV LC_ALL=en_US.UTF-8

# Make Gemfile* accesible
COPY Gemfile* /developers/
WORKDIR /developers

# Install bundler
RUN gem install bundler:1.16.1

# Install RubyGems dependencies
RUN bundle install

# Install node deps
RUN npm install -g \
    grunt-cli@1.4.3 \
    documentation@13.2.5

# Install Python dependencies
RUN python3 -m pip install --upgrade \
    pip==21.3 \
    setuptools==58.1.0
RUN python3 -m pip install \
    geopandas==0.9.0 \
    sphinx==4.2.0 \
    sphinxcontrib-napoleon==0.7 \
    pandocfilters==1.5.0 \
    nbconvert==6.0.7 \
    notebook==6.4.4

# Finish the setup
COPY entrypoint.sh /usr/local/bin/
RUN chmod 755 /usr/local/bin/entrypoint.sh
RUN ln -s /usr/local/bin/entrypoint.sh /entrypoint.sh

EXPOSE 9000

ENTRYPOINT ["entrypoint.sh"]

CMD ["bash"]
