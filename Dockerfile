FROM ubuntu:bionic

# Avoid user interaction with tzdata
ARG DEBIAN_FRONTEND=noninteractive

# Install some required stuff
RUN apt-get update
RUN apt-get install -y software-properties-common

RUN add-apt-repository ppa:deadsnakes/ppa

RUN apt-get update && apt-get install -y \
    curl wget build-essential ruby-full python3.7 python3-pip nodejs npm git-all \
    locales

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

RUN python3.7 -m pip install 'nbconvert<6'
RUN python3.7 -m pip install notebook

# Install Grunt and the Grunt CLI
RUN npm install -g grunt --save-dev
RUN npm install -g grunt-cli

# Install the Documentation Generator
RUN npm install -g documentation

# Install ruby-install
RUN wget -O ruby-install-0.7.1.tar.gz https://github.com/postmodern/ruby-install/archive/v0.7.1.tar.gz
RUN tar -xzvf ruby-install-0.7.1.tar.gz
RUN cd ruby-install-0.7.1 && make install

# Install Ruby
RUN ruby-install ruby 2.3.0

# Set Ruby version to 2.3.0
RUN echo '2.3.0' > .ruby-version

# Avoid error `can't find gem bundler (>= 0.a) with executable bundle`
RUN gem update --system

# Install bundler
RUN gem install bundler:1.16.1

# Install RubyGems dependencies which include Jekyll
RUN bundle install

# Install Python dependencies to generate the doc
RUN python3.7 -m pip install geopandas
RUN python3.7 -m pip install sphinx
RUN python3.7 -m pip install sphinxcontrib-napoleon

# Install Pandoc 2.1.2. Check the documentation
RUN wget -qO- https://get.haskellstack.org/ | sh
RUN wget https://hackage.haskell.org/package/pandoc-1.17.0.3/pandoc-1.17.0.3.tar.gz
RUN tar xvzf pandoc-1.17.0.3.tar.gz
RUN cd pandoc-1.17.0.3 && stack setup
RUN cd pandoc-1.17.0.3 && stack install

# Install the pandoc filters
RUN python3.7 -m pip install pandocfilters

# Finish the setup
COPY entrypoint.sh /usr/local/bin/
RUN chmod 755 /usr/local/bin/entrypoint.sh
RUN ln -s /usr/local/bin/entrypoint.sh /entrypoint.sh

EXPOSE 9000

ENTRYPOINT ["entrypoint.sh"]

CMD ["bash"]
